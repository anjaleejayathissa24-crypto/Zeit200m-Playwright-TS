
import { test, expect } from '../../src/fixtures/auth.fixture';

test.describe('Error Handling - Session Expiration', () => {

  test('ERROR_SESSION_001 - Handle expired session', async ({
    authenticatedPage
  }) => {
    let interceptedRequests = 0;
    await authenticatedPage.route('**/api/**', async route => {
      interceptedRequests += 1;
      await route.fulfill({
        status: 401,
        contentType: 'application/json',
        body: JSON.stringify({
          message: 'Session expired'
        })
      });
    });

    await authenticatedPage.goto('/users', { waitUntil: 'domcontentloaded' });

    await expect(authenticatedPage.locator('body')).toBeVisible();

    await expect.poll(() => interceptedRequests).toBeGreaterThan(0);
    await expect.poll(async () => {
      return new URL(authenticatedPage.url()).pathname;
    }).toMatch(/login|signin/i);
  });

  test('ERROR_SESSION_002 - Verify login page accessibility', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.goto('/login');

    await expect(authenticatedPage.locator('body')).toBeVisible();

    await expect(
      authenticatedPage.getByLabel(/email|username/i).first()
    ).toBeVisible();
  });

});
