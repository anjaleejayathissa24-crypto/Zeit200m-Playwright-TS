import { test, expect } from '../../src/fixtures/base.fixture';
import { expectProtectedRoute, featureRoutes } from '../support';

test.describe('Access control', () => {
  test.skip(!featureRoutes.dashboard, 'Set DASHBOARD_ROUTE to the authenticated dashboard route.');
  test('blocks access to protected pages without a signed-in session', async ({ page }) => {
    await expectProtectedRoute(page, featureRoutes.dashboard!);
  });
});
