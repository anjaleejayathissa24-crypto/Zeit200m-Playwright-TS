
import { test, expect } from '@playwright/test';

const getApiUrl = (path: string): string =>
  `${process.env.API_BASE_URL ?? ''}${path}`;

const getApiHeaders = (): Record<string, string> => {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };

  if (process.env.API_TOKEN) {
    headers.Authorization = `Bearer ${process.env.API_TOKEN}`;
  }

  return headers;
};

test.describe('API PUT Testing', () => {

  test('API_PUT_001 - Update an existing record', async ({ request }) => {
    test.skip(
      !process.env.API_PUT_PATH || !process.env.API_PUT_BODY,
      'Configure API_PUT_PATH and API_PUT_BODY'
    );

    const response = await request.put(
      getApiUrl(process.env.API_PUT_PATH!),
      {
        headers: getApiHeaders(),
        data: JSON.parse(process.env.API_PUT_BODY!)
      }
    );

    expect([200, 204]).toContain(response.status());
  });

});
