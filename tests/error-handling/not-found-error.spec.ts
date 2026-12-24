
import { test, expect } from '@playwright/test';

test.describe('Error Handling - Not Found', () => {

  test('ERROR_404_001 - Handle invalid page URL', async ({
    page
  }) => {
    const response = await page.goto('/this-page-does-not-exist-987654');

    expect(
      response === null || response.status() === 404 ||
      response.status() === 200
    ).toBeTruthy();

    await expect(page.locator('body')).toBeVisible();
  });

  test('ERROR_404_002 - Handle missing API endpoint', async ({
    request
  }) => {
    const baseURL = process.env.API_BASE_URL;

    test.skip(!baseURL, 'Configure API_BASE_URL');

    const response = await request.get(
      `${baseURL}/api/this-endpoint-does-not-exist-987654`
    );

    expect(response.status()).toBe(404);
  });

});
