import { test, expect } from '../../src/fixtures/base.fixture';
import { expectProtectedRoute, featureRoutes } from '../support';

test.describe('Projects - negative', () => {
  test.skip(!featureRoutes.projects, 'Set PROJECTS_ROUTE to the authenticated feature route.');
  test('denies signed-out access to the feature', async ({ page }) => {
    await expectProtectedRoute(page, featureRoutes.projects!);
  });
});
