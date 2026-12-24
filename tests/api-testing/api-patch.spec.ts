
import { test, expect } from '@playwright/test';

const getApiUrl = (path: string): string => {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const baseUrl = (process.env.API_BASE_URL || '').replace(/\/$/, '');
  return `${baseUrl}/${path.replace(/^\//, '')}`;
};

const getApiHeaders = (): Record<string, string> => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };

  const token = process.env.API_TOKEN;
  if (token) {
    headers.Authorization = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
  }

  return headers;
};

test.describe('API PATCH Testing', () => {

  test('API_PATCH_001 - Partially update a record', async ({ request }) => {
    test.skip(
      !process.env.API_PATCH_PATH || !process.env.API_PATCH_BODY,
      'Configure API_PATCH_PATH and API_PATCH_BODY'
    );

    const response = await request.patch(
      getApiUrl(process.env.API_PATCH_PATH!),
      {
        headers: getApiHeaders(),
        data: JSON.parse(process.env.API_PATCH_BODY!)
      }
    );

    expect([200, 204]).toContain(response.status());
  });

});
