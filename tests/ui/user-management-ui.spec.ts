import { expect, test } from '@playwright/test';

function registerUiSmokeTest(name: string, path: string): void {
	test(`${name} page loads`, async ({ page }) => {
		const response = await page.goto(path, { waitUntil: 'domcontentloaded' });
		expect(response?.ok()).toBeTruthy();
	});
}

registerUiSmokeTest('User Management', '/users');