import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Dashboard - data validation', () => {
  test.skip(
    !hasTestCredentials || !featureRoutes.dashboard,
    'Set credentials and DASHBOARD_ROUTE to run authenticated dashboard tests.',
  );

  test('renders dashboard content after sign-in', async ({ authenticatedPage }) => {
    await expectFeatureHeading(authenticatedPage, featureRoutes.dashboard, /dashboard|welcome back/i);
    await expect(authenticatedPage.getByRole('main')).toBeVisible();
  });
});
