
import { test, expect } from '@playwright/test';

test.describe('Error Handling - Unauthorized Access', () => {

  test('ERROR_UNAUTH_001 - Handle unauthorized API request', async ({
    request
  }) => {
    const baseURL = process.env.API_BASE_URL;

    test.skip(!baseURL, 'Configure API_BASE_URL');

    const response = await request.get(
      `${baseURL}/api/auth/me`,
      {
        headers: {
          Accept: 'application/json'
        }
      }
    );

    expect([401, 403]).toContain(response.status());
  });

  test('ERROR_UNAUTH_002 - Handle restricted page access', async ({
    browser
  }) => {
    const context = await browser.newContext();

    try {
      const page = await context.newPage();

      await page.goto('/users');

      await expect(page.locator('body')).toBeVisible();

      await expect.poll(async () => {
        return new URL(page.url()).pathname;
      }).toMatch(/login|signin/i);
    } finally {
      await context.close();
    }
  });

});
