import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Projects - positive', () => {
  test.skip(!hasTestCredentials || !featureRoutes.projects, 'Set credentials and PROJECTS_ROUTE to run this feature test.');
  test('loads the feature page after sign-in', async ({ authenticatedPage }) => {
    await expectFeatureHeading(authenticatedPage, featureRoutes.projects, /brand/i);
  });
});
