import { test, expect } from '../../../src/fixtures/base.fixture';
import { LoginPage } from '../../../src/pages/LoginPage';

test.describe('Login - validation', () => {
  test('shows required-field messages when submitted empty', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.submitButton().click();

    await expect(page.getByText('Email address is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
  });

  test('masks the password and allows the user to reveal it', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.passwordInput().fill('example-password');

    await expect(login.passwordInput()).toHaveAttribute('type', 'password');
    await page.getByRole('button', { name: 'Show password' }).click();
    await expect(login.passwordInput()).toHaveAttribute('type', 'text');
  });

  test('toggles the page theme and can restore the original theme', async ({ page }) => {
    await page.goto('/login');
    const switchToDark = page.getByRole('button', { name: 'Switch to dark theme' });
    await expect(switchToDark).toBeVisible();
    await switchToDark.click();

    const switchToLight = page.getByRole('button', { name: 'Switch to light theme' });
    await expect(switchToLight).toBeVisible();
    await switchToLight.click();
    await expect(switchToDark).toBeVisible();
  });

  test('changes the selected highlight tab', async ({ page }) => {
    await page.goto('/login');
    const secondTab = page.getByRole('tab', { name: 'Highlight 2' });
    await secondTab.click();
    await expect(secondTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tab', { name: 'Highlight 1' })).toHaveAttribute('aria-selected', 'false');
  });

  test('opens the administrator password-reset dialog', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await page.getByRole('button', { name: 'Forgot password?' }).click();

    const dialog = page.getByRole('dialog', { name: 'Forgot your password?' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('textbox', { name: 'Registered email address' })).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Notify administrator' })).toBeVisible();
    await dialog.getByRole('button', { name: 'Close dialog' }).click();
    await expect(dialog).toBeHidden();
  });

  test('cancel closes the administrator password-reset dialog', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: 'Forgot password?' }).click();

    const dialog = page.getByRole('dialog', { name: 'Forgot your password?' });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('button', { name: 'Cancel' }).click();
    await expect(dialog).toBeHidden();
  });
});
