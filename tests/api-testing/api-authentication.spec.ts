
import { test, expect } from '@playwright/test';

function getApiUrl(path: string): string {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    throw new Error('Configure API_BASE_URL');
  }

  return new URL(path, baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`).toString();
}

test.describe('API Authentication Testing', () => {

  test('API_AUTH_001 - Reject request without token', async ({ request }) => {
    test.skip(!process.env.API_AUTH_PATH, 'Configure API_AUTH_PATH');

    const response = await request.get(
      getApiUrl(process.env.API_AUTH_PATH!),
      {
        headers: {
          Accept: 'application/json'
        }
      }
    );

    expect([401, 403]).toContain(response.status());
  });

  test('API_AUTH_002 - Reject invalid token', async ({ request }) => {
    test.skip(!process.env.API_AUTH_PATH, 'Configure API_AUTH_PATH');

    const response = await request.get(
      getApiUrl(process.env.API_AUTH_PATH!),
      {
        headers: {
          Authorization: 'Bearer invalid-test-token',
          Accept: 'application/json'
        }
      }
    );

    expect([401, 403]).toContain(response.status());
  });

});
