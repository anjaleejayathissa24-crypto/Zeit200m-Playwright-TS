import { test, expect } from '../../src/fixtures/auth.fixture';
import { getAuthenticatedApiResponse, getConfiguredApiEndpoint, getProjectFrontendURL } from '../api-test-helpers';

test.describe('Auth API', () => {
  test('returns the authenticated user from the session endpoint', async ({ authenticatedPage }, testInfo) => {
    const frontendURL = getProjectFrontendURL(testInfo.project.name);
    const endpoint = getConfiguredApiEndpoint('AUTH_API_ENDPOINT', frontendURL);
    if (!endpoint) throw new Error('AUTH_API_ENDPOINT is not configured.');
    const response = await getAuthenticatedApiResponse(authenticatedPage, endpoint);
    expect(response.ok(), `Expected AUTH_API_ENDPOINT to respond successfully, got ${response.status()}`).toBeTruthy();
  });
});
