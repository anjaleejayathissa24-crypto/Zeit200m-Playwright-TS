import { expect, test } from '@playwright/test';

test('Screenshot Taker', async ({ page }) => {
	const response = await page.goto('/screenshot-taker');

	expect(response?.ok()).toBeTruthy();
});