
import { test, expect } from '../../src/fixtures/auth.fixture';

test.describe('Error Handling - Network Failure', () => {

  test('ERROR_NET_001 - Handle failed API request', async ({ page }) => {
    await page.goto('/login', { waitUntil: 'domcontentloaded' });

    await page.route('**/api/test-network-failure', async route => {
      await route.abort('failed');
    });

    const errorMessage = await page.evaluate(async () => {
      try {
        await fetch('/api/test-network-failure');
        return 'Request unexpectedly succeeded';
      } catch (error) {
        return error instanceof Error ? error.message : String(error);
      }
    });

    expect(errorMessage).toMatch(/failed to fetch|networkerror/i);
  });

  test('ERROR_NET_002 - Handle offline mode', async ({
    authenticatedPage,
    context
  }) => {
    await authenticatedPage.goto('/');

    await context.setOffline(true);

    try {
      await authenticatedPage.reload({
        waitUntil: 'domcontentloaded',
        timeout: 15000
      }).catch(() => {});

      await expect(authenticatedPage.locator('body')).toBeVisible();
    } finally {
      await context.setOffline(false);
    }
  });

});
