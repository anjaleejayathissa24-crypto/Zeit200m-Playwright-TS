import { expect, test } from '@playwright/test';

test('Content Pool UI smoke test', async ({ page }) => {
	await page.goto('/content-pool');
	await expect(page.locator('body')).toBeVisible();
});