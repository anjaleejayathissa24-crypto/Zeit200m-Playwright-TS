import { test } from '@playwright/test';

test('Scheduling', async ({ page }) => {
	await page.goto('/scheduling');
});