
import { test, expect } from '../../src/fixtures/auth.fixture';

test.describe('User Management - API Tests', () => {

  test('UM_API_001 - Monitor user API responses', async ({
    authenticatedPage
  }) => {
    const apiResponses: {
      url: string;
      status: number;
    }[] = [];

    authenticatedPage.on('response', response => {
      if (/\/api\/users(?:[/?]|$)/i.test(response.url())) {
        apiResponses.push({
          url: response.url(),
          status: response.status()
        });
      }
    });

    await authenticatedPage.goto('/users');

    await authenticatedPage.waitForLoadState('networkidle')
      .catch(() => {});

    console.log('User API responses:', apiResponses);

    expect(apiResponses.length).toBeGreaterThan(0);

    const serverErrors = apiResponses.filter(
      response => response.status >= 500
    );

    expect(serverErrors).toHaveLength(0);
  });

  test('UM_API_002 - Verify user API response status', async ({
    authenticatedPage
  }) => {
    const apiStatuses: number[] = [];

    authenticatedPage.on('response', response => {
      if (/\/api\/users(?:[/?]|$)/i.test(response.url())) {
        apiStatuses.push(response.status());
      }
    });

    await authenticatedPage.goto('/users');

    await authenticatedPage.waitForLoadState('networkidle')
      .catch(() => {});

    console.log('API status codes:', apiStatuses);

    expect(apiStatuses.length).toBeGreaterThan(0);

    for (const status of apiStatuses) {
      expect(status).toBeLessThan(500);
    }
  });

});
