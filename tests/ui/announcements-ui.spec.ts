import { test, expect } from '@playwright/test';

test('Announcements', async ({ page }) => {
  await page.goto('/announcements');
  await expect(page).toHaveURL(/\/announcements/);
});