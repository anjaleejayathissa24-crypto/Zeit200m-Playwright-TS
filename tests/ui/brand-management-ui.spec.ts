import { test, expect } from '@playwright/test';

test.describe('Brand Management', () => {
  test('smoke', async ({ page }) => {
    await page.goto('/brand-management');
    await expect(page).toHaveURL(/\/brand-management(?:[/?#]|$)/);
  });
});