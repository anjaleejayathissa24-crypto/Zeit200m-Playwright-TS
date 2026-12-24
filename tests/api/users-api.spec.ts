import { test } from '../../src/fixtures/auth.fixture';
import { expectApiAccessMatchesNavigation, featureRoutes } from '../support';
import { getAuthenticatedApiResponse, getConfiguredApiEndpoint, getProjectFrontendURL } from '../api-test-helpers';

test.describe('Users API', () => {
  test('returns users', async ({ authenticatedPage }, testInfo) => {
    const frontendURL = getProjectFrontendURL(testInfo.project.name);
    const endpoint = getConfiguredApiEndpoint('USERS_API_ENDPOINT', frontendURL);
    if (!endpoint) throw new Error('USERS_API_ENDPOINT is not configured.');
    const response = await getAuthenticatedApiResponse(authenticatedPage, endpoint);
    await expectApiAccessMatchesNavigation(authenticatedPage, featureRoutes.users, response);
  });
});
