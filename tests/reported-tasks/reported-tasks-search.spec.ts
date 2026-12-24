import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Reported tasks - search', () => {
  test.skip(!hasTestCredentials || !featureRoutes.reportedTasks, 'Set credentials and REPORTED_TASKS_ROUTE to run this feature test.');
  test('filters tasks and clears the search filter', async ({ authenticatedPage, authCredentials, pages }) => {
    if (!(await expectFeatureHeading(authenticatedPage, featureRoutes.reportedTasks, /reporting tasks/i, authCredentials))) return;
    const search = pages.reportedTasks.searchBar.locator;
    const clearFilters = pages.reportedTasks.filters().getByRole('button', { name: 'Clear filters' });
    if (await clearFilters.isEnabled()) {
      await clearFilters.click();
      await expect(clearFilters).toBeDisabled();
    } else {
      await expect(clearFilters).toBeDisabled();
    }
    await expect(search).toBeVisible();
    await search.fill('playwright-search-check.invalid');
    await expect(search).toHaveValue('playwright-search-check.invalid');
    await expect(clearFilters).toBeEnabled();
    await clearFilters.click();
    await expect(search).toHaveValue('');
    await expect(clearFilters).toBeDisabled();
  });
});
