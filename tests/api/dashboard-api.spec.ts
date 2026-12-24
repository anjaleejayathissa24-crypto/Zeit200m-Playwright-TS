import { test, expect } from '../../src/fixtures/auth.fixture';
import { getAuthenticatedApiResponse, getConfiguredApiEndpoint, getProjectFrontendURL } from '../api-test-helpers';

test.describe('Dashboard API', () => {
  test('returns dashboard overview data', async ({ authenticatedPage }, testInfo) => {
    const frontendURL = getProjectFrontendURL(testInfo.project.name);
    const endpoint = getConfiguredApiEndpoint('DASHBOARD_API_ENDPOINT', frontendURL);
    if (!endpoint) throw new Error('DASHBOARD_API_ENDPOINT is not configured.');
    const response = await getAuthenticatedApiResponse(authenticatedPage, endpoint);
    expect(response.ok(), `Expected DASHBOARD_API_ENDPOINT to respond successfully, got ${response.status()}`).toBeTruthy();
  });
});
