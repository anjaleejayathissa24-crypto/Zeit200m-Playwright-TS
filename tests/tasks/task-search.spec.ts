import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Tasks - search', () => {
  test.skip(!hasTestCredentials || !featureRoutes.tasks, 'Set credentials and TASKS_ROUTE to run this feature test.');
  test('accepts a search query on the feature page', async ({ authenticatedPage }) => {
    if (!(await expectFeatureHeading(authenticatedPage, featureRoutes.tasks, /tasks/i))) return;
    const search = authenticatedPage.getByRole('textbox', { name: 'Search tasks, engineers, brands...' });
    await expect(search).toBeVisible();
    await search.fill('playwright-search-check');
    await expect(search).toHaveValue('playwright-search-check');
  });
});
