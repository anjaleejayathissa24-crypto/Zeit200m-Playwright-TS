
import { test, expect } from '@playwright/test';

const getApiUrl = (path: string): string => {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error('Configure API_BASE_URL');
  }

  return `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
};

const getApiHeaders = (): Record<string, string> => ({
  'Content-Type': 'application/json',
  ...(process.env.API_TOKEN
    ? { Authorization: `Bearer ${process.env.API_TOKEN}` }
    : {})
});

test.describe('API Negative Testing', () => {

  test('API_NEG_001 - Reject invalid request payload', async ({ request }) => {
    test.skip(
      !process.env.API_POST_PATH,
      'Configure API_POST_PATH'
    );

    const response = await request.post(
      getApiUrl(process.env.API_POST_PATH!),
      {
        headers: getApiHeaders(),
        data: {}
      }
    );

    expect([400, 422]).toContain(response.status());
  });

  test('API_NEG_002 - Reject malformed JSON', async ({ request }) => {
    test.skip(
      !process.env.API_POST_PATH,
      'Configure API_POST_PATH'
    );

    const response = await request.post(
      getApiUrl(process.env.API_POST_PATH!),
      {
        headers: getApiHeaders(),
        data: '{ invalid json',
        failOnStatusCode: false
      }
    );

    expect([400, 415, 422]).toContain(response.status());
  });

});
