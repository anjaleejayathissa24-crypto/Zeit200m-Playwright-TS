import { test, expect } from '../../src/fixtures/base.fixture';
import { expectProtectedRoute, featureRoutes } from '../support';

test.describe('Group Management - negative', () => {
  test.skip(!featureRoutes.groupManagement, 'Set GROUP_MANAGEMENT_ROUTE to the authenticated feature route.');
  test('denies signed-out access to the feature', async ({ page }) => {
    await expectProtectedRoute(page, featureRoutes.groupManagement);
  });
});
