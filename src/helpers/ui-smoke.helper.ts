import { expect, test } from '../../src/fixtures/auth.fixture';
import type { Page } from '@playwright/test';

export function registerUiSmokeTest(
  moduleName: string,
  route: string
): void {
  test.describe(`${moduleName} - UI Testing`, () => {
    test(`UI_001 - ${moduleName} page loads correctly`, async ({
      authenticatedPage,
    }) => {
      const page = authenticatedPage;

      await page.goto(route);
      await page.waitForLoadState('domcontentloaded');

      // Check that the user is not redirected to the login page.
      await expect(page).not.toHaveURL(/\/login/);

      // Check that the main page content is visible.
      const main = page.locator('main').first();
      await expect(main).toBeVisible({ timeout: 30000 });

      // Check that the page contains visible content.
      const bodyText = await page.locator('body').innerText();
      expect(bodyText.trim().length).toBeGreaterThan(0);

      // Check that the page has at least one visible heading.
      const heading = page.getByRole('heading').first();
      await expect(heading).toBeVisible({ timeout: 30000 });

      // Check for common application error messages.
      await expect(page.locator('body')).not.toContainText(
        /Internal Server Error|Application error/i
      );
    });
  });
}

export async function expectSignInPageSmoke(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Email Address' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
}