import { test, expect } from '../../src/fixtures/base.fixture';
import { expectProtectedRoute, featureRoutes } from '../support';

test.describe('Reported tasks - negative', () => {
  test.skip(!featureRoutes.reportedTasks, 'Set REPORTED_TASKS_ROUTE to the authenticated feature route.');
  test('denies signed-out access to the feature', async ({ page }) => {
    await expectProtectedRoute(page, featureRoutes.reportedTasks!);
  });
});
