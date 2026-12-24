
import { test, expect } from '@playwright/test';

function getApiUrl(path: string): string {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) return path;

  return new URL(path, `${baseUrl.replace(/\/$/, '')}/`).toString();
}

test.describe('API Authorization Testing', () => {

  test('API_AUTHZ_001 - Verify partner access restrictions', async ({ request }) => {
    test.skip(
      !process.env.API_ADMIN_ONLY_PATH ||
      !process.env.PARTNER_API_TOKEN,
      'Configure admin-only endpoint and partner token'
    );

    const response = await request.get(
      getApiUrl(process.env.API_ADMIN_ONLY_PATH!),
      {
        headers: {
          Authorization: `Bearer ${process.env.PARTNER_API_TOKEN}`,
          Accept: 'application/json'
        }
      }
    );

    expect([401, 403]).toContain(response.status());
  });

});
