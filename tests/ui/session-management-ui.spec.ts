import { test } from '@playwright/test';

test('Session Management', async ({ page }) => {
	await page.goto('/sessions');
});