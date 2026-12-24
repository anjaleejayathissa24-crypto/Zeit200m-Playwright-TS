
import { test, expect } from '@playwright/test';

const getApiUrl = (path: string): string => {
  const baseUrl = (process.env.API_BASE_URL || '').replace(/\/+$/, '');
  return `${baseUrl}/${path.replace(/^\/+/, '')}`;
};

const getApiHeaders = (): Record<string, string> => {
  const headers: Record<string, string> = {};
  const token = process.env.API_TOKEN || process.env.API_AUTH_TOKEN;

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

test.describe('API Status Code Testing', () => {

  test('API_STATUS_001 - Verify successful response', async ({ request }) => {
    test.skip(!process.env.API_GET_PATH, 'Configure API_GET_PATH');

    const response = await request.get(
      getApiUrl(process.env.API_GET_PATH!),
      { headers: getApiHeaders() }
    );

    expect(response.status()).toBe(200);
  });

  test('API_STATUS_002 - Verify not found response', async ({ request }) => {
    test.skip(!process.env.API_NOT_FOUND_PATH, 'Configure API_NOT_FOUND_PATH');

    const response = await request.get(
      getApiUrl(process.env.API_NOT_FOUND_PATH!),
      { headers: getApiHeaders() }
    );

    expect(response.status()).toBe(404);
  });

});
