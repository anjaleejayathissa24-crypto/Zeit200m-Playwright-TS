import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Notifications - positive', () => {
  test.skip(!hasTestCredentials || !featureRoutes.notifications, 'Set credentials and NOTIFICATIONS_ROUTE to run this feature test.');
  test('loads the feature page after sign-in', async ({ authenticatedPage }) => {
    await expectFeatureHeading(authenticatedPage, featureRoutes.notifications, /announcements/i);
  });
});
