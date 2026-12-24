import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Users - CRUD', () => {
  test.skip(!hasTestCredentials || !featureRoutes.users, 'Set credentials and USERS_ROUTE to run this feature test.');
  test('shows a feature list table after sign-in', async ({ authenticatedPage }) => {
    if (!(await expectFeatureHeading(authenticatedPage, featureRoutes.users, /users|user management/i))) return;
    const table = authenticatedPage.getByRole('table').first();
    await expect(table).toBeVisible();
    await expect(table.getByRole('row').first()).toBeVisible();
  });
});
