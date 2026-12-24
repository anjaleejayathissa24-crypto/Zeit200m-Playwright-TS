import { test, expect } from '../../src/fixtures/base.fixture';

test.describe('Authentication security', () => {
  test('uses HTTPS and masks the password on the sign-in page', async ({ page }) => {
    await page.goto('/login');
    expect(page.url()).toMatch(/^https:\/\//);
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveAttribute('type', 'password');
  });
});
