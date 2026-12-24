import { test, expect } from '../../src/fixtures/auth.fixture';
import { getAuthenticatedApiResponse, getConfiguredApiEndpoint, getProjectFrontendURL } from '../api-test-helpers';

test.describe('Notifications API', () => {
  test('returns notifications', async ({ authenticatedPage }, testInfo) => {
    const frontendURL = getProjectFrontendURL(testInfo.project.name);
    const endpoint = getConfiguredApiEndpoint('NOTIFICATIONS_API_ENDPOINT', frontendURL);
    if (!endpoint) throw new Error('NOTIFICATIONS_API_ENDPOINT is not configured.');
    const response = await getAuthenticatedApiResponse(authenticatedPage, endpoint);
    expect(response.ok(), `Expected NOTIFICATIONS_API_ENDPOINT to respond successfully, got ${response.status()}`).toBeTruthy();
  });
});
