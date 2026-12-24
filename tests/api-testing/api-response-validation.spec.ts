
import { test, expect, type APIResponse } from '@playwright/test';

function getApiUrl(path: string): string {
  const baseUrl = process.env.API_BASE_URL;
  return baseUrl ? new URL(path, baseUrl).toString() : path;
}

function getApiHeaders(): Record<string, string> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  const token = process.env.API_TOKEN;

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

async function validateJsonResponse(response: APIResponse): Promise<unknown> {
  expect(response.headers()['content-type']).toContain('application/json');
  return response.json();
}

test.describe('API Response Validation', () => {

  test('API_RESPONSE_001 - Verify JSON response', async ({ request }) => {
    test.skip(!process.env.API_GET_PATH, 'Configure API_GET_PATH');

    const response = await request.get(
      getApiUrl(process.env.API_GET_PATH!),
      { headers: getApiHeaders() }
    );

    expect(response.ok()).toBeTruthy();

    const data = await validateJsonResponse(response);

    expect(data).toBeDefined();
  });

  test('API_RESPONSE_002 - Verify response is not empty', async ({ request }) => {
    test.skip(!process.env.API_GET_PATH, 'Configure API_GET_PATH');

    const response = await request.get(
      getApiUrl(process.env.API_GET_PATH!),
      { headers: getApiHeaders() }
    );

    expect(response.ok()).toBeTruthy();

    const data = await response.json();

    expect(data).not.toBeNull();
  });

  test('API_RESPONSE_003 - Verify response headers', async ({ request }) => {
    test.skip(!process.env.API_GET_PATH, 'Configure API_GET_PATH');

    const response = await request.get(
      getApiUrl(process.env.API_GET_PATH!),
      { headers: getApiHeaders() }
    );

    expect(response.ok()).toBeTruthy();

    expect(response.headers()['content-type']).toContain(
      'application/json'
    );
  });

});
