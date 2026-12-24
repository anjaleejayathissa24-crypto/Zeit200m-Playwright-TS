import { test, expect } from '../../src/fixtures/base.fixture';

test.describe('Security headers', () => {
  test('serves the sign-in page with baseline security headers over HTTPS', async ({ request }) => {
    const response = await request.get('/login');
    expect(response.ok()).toBeTruthy();
    expect(response.url()).toMatch(/^https:\/\//);
    const headers = response.headers();
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-frame-options']).toBe('SAMEORIGIN');
    expect(headers['referrer-policy']).toBe('no-referrer');
  });
});
