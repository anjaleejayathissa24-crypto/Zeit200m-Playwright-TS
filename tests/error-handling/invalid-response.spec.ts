
import { test, expect } from '../../src/fixtures/auth.fixture';

test.describe('Error Handling - Invalid Responses', () => {

  test('ERROR_RESPONSE_001 - Handle malformed JSON', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.route('**/api/**', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: '{ invalid json'
      });
    });

    await authenticatedPage.goto('/users');

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('ERROR_RESPONSE_002 - Handle empty API response', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.route('**/api/**', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: ''
      });
    });

    await authenticatedPage.goto('/users');

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('ERROR_RESPONSE_003 - Handle unexpected response format', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.route('**/api/**', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'text/plain',
        body: 'Unexpected response format'
      });
    });

    await authenticatedPage.goto('/users');

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

});
