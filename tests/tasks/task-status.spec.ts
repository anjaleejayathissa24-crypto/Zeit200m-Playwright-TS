import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Tasks - status', () => {
  test.skip(!hasTestCredentials || !featureRoutes.tasks, 'Set credentials and TASKS_ROUTE to run this feature test.');
  test('exposes an accessible filter control', async ({ authenticatedPage }) => {
    if (!(await expectFeatureHeading(authenticatedPage, featureRoutes.tasks, /tasks/i))) return;
    await expect(authenticatedPage.getByRole('group', { name: 'Filter assigned tasks' }).getByRole('button', { name: 'Development' })).toBeVisible();
  });
});
