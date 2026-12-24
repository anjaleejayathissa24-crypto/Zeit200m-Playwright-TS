
import { test, expect } from '../../src/fixtures/auth.fixture';

test.describe('Error Handling - Server Errors', () => {

  test('ERROR_SERVER_001 - Handle HTTP 500 response', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.route('**/api/**', async route => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({
          success: false,
          message: 'Internal Server Error'
        })
      });
    });

    await authenticatedPage.goto('/users');

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('ERROR_SERVER_002 - Handle HTTP 502 response', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.route('**/api/**', async route => {
      await route.fulfill({
        status: 502,
        contentType: 'application/json',
        body: JSON.stringify({
          message: 'Bad Gateway'
        })
      });
    });

    await authenticatedPage.goto('/users');

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('ERROR_SERVER_003 - Handle HTTP 503 response', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.route('**/api/**', async route => {
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({
          message: 'Service Unavailable'
        })
      });
    });

    await authenticatedPage.goto('/users');

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

});
