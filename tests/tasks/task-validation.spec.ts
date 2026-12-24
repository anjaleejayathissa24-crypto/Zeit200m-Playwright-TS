import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Tasks - validation', () => {
  test.skip(!hasTestCredentials || !featureRoutes.tasks, 'Set credentials and TASKS_ROUTE to run this feature test.');
  test('opens the feature form without submitting data', async ({ authenticatedPage }) => {
    if (!(await expectFeatureHeading(authenticatedPage, featureRoutes.tasks, /tasks/i))) return;
    const action = authenticatedPage.getByRole('button', { name: /create|add|new|invite/i }).first();
    await expect(action).toBeVisible();
    await action.click();
    await expect(authenticatedPage.getByRole('dialog')).toBeVisible();
  });
});
