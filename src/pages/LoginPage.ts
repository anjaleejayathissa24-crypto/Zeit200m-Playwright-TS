
import { expect, type Page, type Response } from '@playwright/test';

export class LoginPage {
  constructor(readonly page: Page) {}

  emailInput() {
    return this.page.getByLabel(/email|username/i).first();
  }

  passwordInput() {
    return this.page.getByLabel(/password/i).first();
  }

  submitButton() {
    return this.page.getByRole('button', { name: /sign in|log in|login/i });
  }

  async goto(path = '/login'): Promise<void> {
    const response = await this.page.goto(path, { waitUntil: 'domcontentloaded' });
    await this.throwIfRateLimited(response);
    await this.page.waitForLoadState('networkidle');
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput().fill(email);
    await this.passwordInput().fill(password);
    await this.submitButton().click();
    await this.page.waitForFunction(
      () =>
        !/^\/login\/?$/.test(window.location.pathname) ||
        document.body?.innerText.includes('You are being rate limited') === true ||
        /invalid credentials|incorrect email|incorrect password|authentication failed/i.test(document.body?.innerText ?? '') ||
        [...document.querySelectorAll('button')].some(
          (button) =>
            button.getClientRects().length > 0 &&
            (button.getAttribute('aria-label')?.trim() === 'Logout' ||
              button.textContent?.trim() === 'Logout'),
        ),
      undefined,
      { timeout: 25_000 },
    );

    await this.throwIfRateLimited();
    await this.throwIfInvalidCredentials();
  }

  private async throwIfInvalidCredentials(): Promise<void> {
    const invalidCredentials = this.page.getByText(
      /invalid credentials|incorrect email|incorrect password|authentication failed/i,
    ).first();
    if (await invalidCredentials.isVisible()) {
      throw new Error(
        'Login rejected: invalid credentials. Verify the test account email and password in Jenkins credentials.',
      );
    }
  }

  private async throwIfRateLimited(response?: Response | null): Promise<void> {
    if (
      response?.status() === 429 ||
      await this.page.getByRole('heading', { name: /you are being rate limited/i }).isVisible()
    ) {
      throw new Error(
        'Cloudflare rate-limited the login request (Error 1015); the site must be unblocked before this authenticated test can run.',
      );
    }
  }
}
