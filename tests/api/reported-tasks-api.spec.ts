import { test, expect } from '../../src/fixtures/auth.fixture';
import { getAuthenticatedApiResponse, getConfiguredApiEndpoint, getProjectFrontendURL } from '../api-test-helpers';

test.describe('Reported tasks API', () => {
  test('returns reporting tasks', async ({ authenticatedPage }, testInfo) => {
    const frontendURL = getProjectFrontendURL(testInfo.project.name);
    const endpoint = getConfiguredApiEndpoint('REPORTED_TASKS_API_ENDPOINT', frontendURL);
    if (!endpoint) throw new Error('REPORTED_TASKS_API_ENDPOINT is not configured.');
    const response = await getAuthenticatedApiResponse(authenticatedPage, endpoint);
    expect(response.ok(), `Expected REPORTED_TASKS_API_ENDPOINT to respond successfully, got ${response.status()}`).toBeTruthy();
  });
});
