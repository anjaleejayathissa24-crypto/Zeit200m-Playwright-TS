import { test } from '@playwright/test';

test('User Shifts', async ({ page }) => {
	await page.goto('/shifts');
});