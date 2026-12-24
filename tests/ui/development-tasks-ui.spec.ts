import { expect, test } from '@playwright/test';

test('Development Tasks page loads', async ({ page }) => {
	const response = await page.goto('/development-task');

	expect(response?.status()).toBeLessThan(500);
});