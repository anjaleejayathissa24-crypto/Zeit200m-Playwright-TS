import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Dashboard - UI', () => {
  test.skip(!hasTestCredentials || !featureRoutes.dashboard, 'Set credentials and DASHBOARD_ROUTE to run this feature test.');
  test('renders the dashboard heading and main landmark', async ({ authenticatedPage }) => {
    await expectFeatureHeading(authenticatedPage, featureRoutes.dashboard, /dashboard|welcome back/i);
    await expect(authenticatedPage.getByRole('main')).toBeVisible();
  });
});
