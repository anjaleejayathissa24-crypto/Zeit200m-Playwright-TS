import { test, expect } from '../../../src/fixtures/base.fixture';
import { LoginPage } from '../../../src/pages/LoginPage';
import { getInvalidTestCredentials } from '../../support';

test.describe('Login - negative', () => {
  test('rejects a malformed email address before submitting', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    const email = login.emailInput();
    await email.fill('not-an-email');
    await login.passwordInput().fill('not-a-real-password');

    const isValidEmail = await email.evaluate((input) => (input as HTMLInputElement).validity.valid);
    expect(isValidEmail).toBe(false);
    await login.submitButton().click();

    await expect(page).toHaveURL(/\/login/);
  });

  test('requires an email address', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.passwordInput().fill('not-a-real-password');
    await login.submitButton().click();

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('button', { name: 'Logout', exact: true })).toHaveCount(0);
  });

  test('requires a password when the email is provided', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.emailInput().fill('qa-user@example.test');
    await login.submitButton().click();

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('button', { name: 'Logout', exact: true })).toHaveCount(0);
  });

  test('rejects one dedicated nonexistent test account', async ({ page }, testInfo) => {
    const credentials = getInvalidTestCredentials(testInfo.project.name);
    const login = new LoginPage(page);
    await login.goto();
    await login.emailInput().fill(credentials.email);
    await login.passwordInput().fill(credentials.password);
    await login.submitButton().click();
    await expect(page.getByText(/invalid credentials/i).first())
      .toBeVisible({ timeout: 15_000 });
    await expect(page.getByRole('heading', { name: 'Sign In' })).toBeVisible();
  });
});
