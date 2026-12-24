import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Tasks - CRUD', () => {
  test.skip(!hasTestCredentials || !featureRoutes.tasks, 'Set credentials and TASKS_ROUTE to run this feature test.');
  test('shows a feature list table after sign-in', async ({ authenticatedPage, authCredentials }) => {
    if (!(await expectFeatureHeading(authenticatedPage, featureRoutes.tasks, /tasks/i, authCredentials))) return;
    const table = authenticatedPage.getByRole('table').first();
    await expect(table).toBeVisible();
    await expect(table.getByRole('row').first()).toBeVisible();
  });
});
