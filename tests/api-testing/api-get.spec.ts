
import { test, expect } from '@playwright/test';

const getApiUrl = (path: string): string => {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error('Configure API_BASE_URL');
  }

  return `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
};

const getApiHeaders = (): Record<string, string> => {
  const token = process.env.API_TOKEN;
  return {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

test.describe('API GET Testing', () => {

  test('API_GET_001 - Get records successfully', async ({ request }) => {
    test.skip(!process.env.API_GET_PATH, 'Configure API_GET_PATH');

    const response = await request.get(
      getApiUrl(process.env.API_GET_PATH!),
      { headers: getApiHeaders() }
    );

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data).toBeDefined();
  });

  test('API_GET_002 - Verify response time', async ({ request }) => {
    test.skip(!process.env.API_GET_PATH, 'Configure API_GET_PATH');

    const start = Date.now();

    const response = await request.get(
      getApiUrl(process.env.API_GET_PATH!),
      { headers: getApiHeaders() }
    );

    const duration = Date.now() - start;

    expect(response.ok()).toBeTruthy();
    expect(duration).toBeLessThan(5000);
  });

});
