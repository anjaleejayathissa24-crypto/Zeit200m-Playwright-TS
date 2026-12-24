
import { test, expect } from '../../src/fixtures/auth.fixture';

test.describe('Error Handling - Page Loading', () => {

  test('ERROR_PAGE_001 - Verify application page loads', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.goto('/users');

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('ERROR_PAGE_002 - Handle failed resource loading', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.route('**/*.css', async route => {
      await route.abort();
    });

    await authenticatedPage.goto('/users');

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('ERROR_PAGE_003 - Handle failed image loading', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.route('**/*.{png,jpg,jpeg,webp}', async route => {
      await route.abort();
    });

    await authenticatedPage.goto('/users');

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

});
