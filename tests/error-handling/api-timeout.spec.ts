
import { test, expect } from '@playwright/test';

test.describe('Error Handling - API Timeout', () => {
  test('ERROR_TIMEOUT_001 - Handle slow API response', async ({ page }) => {
    // Simulate an API that responds after 5 seconds.
    await page.route('**/api/test-timeout', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 5000));

      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          success: true,
          message: 'API response received',
        }),
      });
    });

    // Wait only until navigation starts, not for every resource to load.
    await page.goto('/', {
      waitUntil: 'commit',
      timeout: 15000,
    });

    // Set a 1-second client-side timeout for the API request.
    const result = await page.evaluate(async () => {
      const controller = new AbortController();

      const timeoutId = window.setTimeout(() => {
        controller.abort();
      }, 1000);

      try {
        const response = await fetch('/api/test-timeout', {
          signal: controller.signal,
        });

        return {
          aborted: false,
          status: response.status,
          errorName: '',
        };
      } catch (error) {
        return {
          aborted:
            error instanceof DOMException &&
            error.name === 'AbortError',
          status: 0,
          errorName:
            error instanceof Error ? error.name : 'Unknown',
        };
      } finally {
        window.clearTimeout(timeoutId);
      }
    });

    // Verify that the slow request was cancelled.
    expect(result.aborted).toBe(true);
    expect(result.errorName).toBe('AbortError');
  });
});
