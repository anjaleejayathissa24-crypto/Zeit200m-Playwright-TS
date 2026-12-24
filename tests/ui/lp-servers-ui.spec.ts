import { expect, test } from '@playwright/test';

test('LP Servers', async ({ page }) => {
	await page.goto('/lp-servers');
	await expect(page).toHaveURL(/\/lp-servers(?:[/?#]|$)/);
});