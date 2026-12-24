import { expect, test } from '@playwright/test';

test('Reporting Tasks', async ({ page }) => {
	await page.goto('/reported-tasks');
	await expect(page).toHaveURL(/\/reported-tasks/);
});