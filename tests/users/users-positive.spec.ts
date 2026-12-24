import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Users - positive', () => {
  test.skip(!hasTestCredentials || !featureRoutes.users, 'Set credentials and USERS_ROUTE to run this feature test.');
  test('loads the feature page after sign-in', async ({ authenticatedPage }) => {
    await expectFeatureHeading(authenticatedPage, featureRoutes.users, /users|user management/i);
  });
});
