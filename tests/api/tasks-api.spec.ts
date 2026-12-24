import { test } from '../../src/fixtures/auth.fixture';
import { expectApiAccessMatchesNavigation, featureRoutes } from '../support';
import { getAuthenticatedApiResponse, getConfiguredApiEndpoint, getProjectFrontendURL } from '../api-test-helpers';

test.describe('Tasks API', () => {
  test('returns development tasks', async ({ authenticatedPage }, testInfo) => {
    const frontendURL = getProjectFrontendURL(testInfo.project.name);
    const endpoint = getConfiguredApiEndpoint('TASKS_API_ENDPOINT', frontendURL);
    if (!endpoint) throw new Error('TASKS_API_ENDPOINT is not configured.');
    const response = await getAuthenticatedApiResponse(authenticatedPage, endpoint);
    await expectApiAccessMatchesNavigation(authenticatedPage, featureRoutes.tasks, response);
  });
});
