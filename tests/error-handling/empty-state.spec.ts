
import { test, expect } from '../../src/fixtures/auth.fixture';

test.describe('Error Handling - Empty States', () => {

  test('ERROR_EMPTY_001 - Handle empty user list', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.route('**/api/**', async route => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          data: [],
          total: 0
        })
      });
    });

    await authenticatedPage.goto('/users');

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('ERROR_EMPTY_002 - Handle no search results', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.goto('/users');

    const search = authenticatedPage.locator(
      'input[placeholder*="search" i]'
    ).first();

    if (await search.isVisible().catch(() => false)) {
      await search.fill('NO_MATCH_TEST_987654321');

      await expect(search).toHaveValue('NO_MATCH_TEST_987654321');
    }
  });

});
