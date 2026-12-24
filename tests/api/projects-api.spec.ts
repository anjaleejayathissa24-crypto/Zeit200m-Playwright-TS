import { test } from '../../src/fixtures/auth.fixture';
import { expectApiAccessMatchesNavigation, featureRoutes } from '../support';
import { getAuthenticatedApiResponse, getConfiguredApiEndpoint, getProjectFrontendURL } from '../api-test-helpers';

test.describe('Projects API', () => {
  test('returns brands', async ({ authenticatedPage }, testInfo) => {
    const frontendURL = getProjectFrontendURL(testInfo.project.name);
    const endpoint = getConfiguredApiEndpoint('PROJECTS_API_ENDPOINT', frontendURL);
    if (!endpoint) throw new Error('PROJECTS_API_ENDPOINT is not configured.');
    const response = await getAuthenticatedApiResponse(authenticatedPage, endpoint);
    await expectApiAccessMatchesNavigation(authenticatedPage, featureRoutes.projects, response);
  });
});
