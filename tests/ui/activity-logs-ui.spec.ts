import { expect, test } from '@playwright/test';

test('Activity Logs', async ({ page }) => {
	await page.goto('/activity-logs');
	await expect(page.locator('body')).toBeVisible();
});