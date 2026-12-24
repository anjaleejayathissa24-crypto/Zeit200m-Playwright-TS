
import { test, expect } from '@playwright/test';

const getApiUrl = (path: string): string => {
  const baseUrl = process.env.API_BASE_URL?.replace(/\/$/, '') ?? '';
  return /^https?:\/\//i.test(path) ? path : `${baseUrl}/${path.replace(/^\//, '')}`;
};

const getApiHeaders = (): Record<string, string> => {
  const headers: Record<string, string> = {};
  if (process.env.API_TOKEN) {
    headers.Authorization = `Bearer ${process.env.API_TOKEN}`;
  }
  return headers;
};

test.describe('API DELETE Testing', () => {

  test('API_DELETE_001 - Delete an existing record', async ({ request }) => {
    test.skip(
      !process.env.API_DELETE_PATH,
      'Configure API_DELETE_PATH'
    );

    const response = await request.delete(
      getApiUrl(process.env.API_DELETE_PATH!),
      { headers: getApiHeaders() }
    );

    expect([200, 202, 204]).toContain(response.status());
  });

});
