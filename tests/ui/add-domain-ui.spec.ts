import { test, expect } from '@playwright/test';

test('Add Domain', async ({ page }) => {
  await page.goto('/add-domain');
  await expect(page).toHaveURL(/\/add-domain(?:[?#].*)?$/);
});