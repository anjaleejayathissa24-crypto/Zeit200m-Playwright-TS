import { test, expect } from '../../src/fixtures/base.fixture';

test.describe('Regression suite', () => {
  test('shows sign-in validation after an empty submission', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Email address is required')).toBeVisible();
    await expect(page.getByText('Password is required')).toBeVisible();
  });
});
