import { expect, test } from '@playwright/test';

test('Group Management', async ({ page }) => {
	await page.goto('/groups');
	await expect(page.locator('body')).toBeVisible();
});