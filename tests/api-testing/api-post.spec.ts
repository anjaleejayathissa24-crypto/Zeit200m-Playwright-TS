
import { test, expect } from '@playwright/test';

const getApiUrl = (path: string) => {
  const baseUrl = (process.env.API_BASE_URL || '').replace(/\/$/, '');
  return `${baseUrl}/${path.replace(/^\//, '')}`;
};

const getApiHeaders = () => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };
  const token = process.env.API_AUTH_TOKEN || process.env.API_TOKEN;

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};

test.describe('API POST Testing', () => {

  test('API_POST_001 - Create a record', async ({ request }) => {
    test.skip(
      !process.env.API_POST_PATH || !process.env.API_POST_BODY,
      'Configure API_POST_PATH and API_POST_BODY'
    );

    const payload = JSON.parse(process.env.API_POST_BODY!);

    const response = await request.post(
      getApiUrl(process.env.API_POST_PATH!),
      {
        headers: getApiHeaders(),
        data: payload
      }
    );

    expect([200, 201]).toContain(response.status());

    const data = await response.json();

    expect(data).toBeDefined();
  });

});
