import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, featureRoutes } from '../support';

test.describe('Global search', () => {
  test.skip(!hasTestCredentials || !featureRoutes.dashboard, 'Set credentials and DASHBOARD_ROUTE to run global search tests.');
  test('does not expose a global search field on the dashboard', async ({ authenticatedPage }) => {
    await authenticatedPage.goto(featureRoutes.dashboard!);
    await expect(authenticatedPage.getByRole('searchbox')).toHaveCount(0);
  });
});
