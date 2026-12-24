import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Dashboard - positive', () => {
  test.skip(!hasTestCredentials || !featureRoutes.dashboard, 'Set credentials and DASHBOARD_ROUTE to run this feature test.');
  test('loads the feature page after sign-in', async ({ authenticatedPage }) => {
    await expectFeatureHeading(authenticatedPage, featureRoutes.dashboard, /dashboard|welcome back/i);
  });
});
