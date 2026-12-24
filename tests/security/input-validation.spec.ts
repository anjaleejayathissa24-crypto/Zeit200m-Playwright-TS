import { test, expect } from '../../src/fixtures/base.fixture';

test.describe('Input validation', () => {
  test('rejects malformed email input before authentication', async ({ page, pages }) => {
    await pages.login.goto();
    const email = page.getByRole('textbox', { name: 'Email Address' });
    await email.fill('invalid-email');
    await page.getByRole('textbox', { name: 'Password' }).fill('example-password');

    const isValidEmail = await email.evaluate((input) => (input as HTMLInputElement).validity.valid);
    expect(isValidEmail).toBe(false);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/\/login/);
  });
});
