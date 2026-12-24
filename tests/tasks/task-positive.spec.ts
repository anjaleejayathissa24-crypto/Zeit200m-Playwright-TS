import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Tasks - positive', () => {
  test.skip(!hasTestCredentials || !featureRoutes.tasks, 'Set credentials and TASKS_ROUTE to run this feature test.');
  test('loads the feature page after sign-in', async ({ authenticatedPage }) => {
    await expectFeatureHeading(authenticatedPage, featureRoutes.tasks!, /tasks/i);
  });
});
