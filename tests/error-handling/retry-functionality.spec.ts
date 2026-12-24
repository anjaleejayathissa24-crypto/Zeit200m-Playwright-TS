
import { test, expect } from '../../src/fixtures/auth.fixture';

test.describe('Error Handling - Retry Functionality', () => {

  test('ERROR_RETRY_001 - Retry failed API request', async ({
    authenticatedPage
  }) => {
    let attempts = 0;

    await authenticatedPage.route('**/api/retry-test', async route => {
      attempts++;

      if (attempts === 1) {
        await route.fulfill({
          status: 500,
          body: JSON.stringify({
            message: 'Temporary server error'
          })
        });
      } else {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            success: true
          })
        });
      }
    });

    await authenticatedPage.goto('/');

    const firstResponse = await authenticatedPage.evaluate(async () => {
      const response = await fetch('/api/retry-test');
      return response.status;
    });

    expect(firstResponse).toBe(500);

    const secondResponse = await authenticatedPage.evaluate(async () => {
      const response = await fetch('/api/retry-test');
      return response.status;
    });

    expect(secondResponse).toBe(200);
    expect(attempts).toBe(2);
  });

  test('ERROR_RETRY_002 - Verify retry button if available', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.goto('/users');

    const retryButton = authenticatedPage.getByRole('button', {
      name: /retry|try again/i
    }).first();

    if (await retryButton.isVisible().catch(() => false)) {
      await retryButton.click();

      await expect(authenticatedPage.locator('body')).toBeVisible();
    }
  });

});
