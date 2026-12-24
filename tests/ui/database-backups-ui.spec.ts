import { test, expect } from '@playwright/test';

test('Database Backups', async ({ page }) => {
  await page.goto('/database-backups');
  await expect(page).toHaveURL(/\/database-backups(?:\/)?$/);
});