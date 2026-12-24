import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Users - validation', () => {
  test.skip(!hasTestCredentials || !featureRoutes.users, 'Set credentials and USERS_ROUTE to run this feature test.');
  test('opens the feature form without submitting data', async ({ authenticatedPage }) => {
    if (!(await expectFeatureHeading(authenticatedPage, featureRoutes.users, /users|user management/i))) return;
    const action = authenticatedPage.getByRole('button', { name: /create|add|new|invite/i }).first();
    await expect(action).toBeVisible();
    await action.click();
    await expect(authenticatedPage.getByRole('dialog')).toBeVisible();
  });
});
