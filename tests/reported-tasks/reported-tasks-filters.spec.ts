import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Reported tasks - filter controls', () => {
  test.skip(!hasTestCredentials || !featureRoutes.reportedTasks, 'Set credentials and REPORTED_TASKS_ROUTE to run this feature test.');
  test('opens filter menus and toggles DDoS and repeating URL filters', async ({ authenticatedPage, authCredentials, pages }) => {
    if (!(await expectFeatureHeading(authenticatedPage, featureRoutes.reportedTasks, /reporting tasks/i, authCredentials))) return;

    const reportedTasksPage = pages.reportedTasks;
    for (const filterButton of [
      reportedTasksPage.brandFilterButton(),
      reportedTasksPage.issueTypeFilterButton(),
      reportedTasksPage.creatorFilterButton(),
    ]) {
      await expect(filterButton).toBeVisible();
      await filterButton.click();
      await authenticatedPage.keyboard.press('Escape');
    }

    const clearFilters = reportedTasksPage.clearFiltersButton();
    if (await clearFilters.isEnabled()) {
      await clearFilters.click();
      await expect(clearFilters).toBeDisabled();
    } else {
      await expect(clearFilters).toBeDisabled();
    }

    for (const toggleButton of [
      reportedTasksPage.filters().getByRole('button', { name: 'Only DDoS' }),
      reportedTasksPage.filters().getByRole('button', { name: 'Repeating URLs' }),
    ]) {
      await toggleButton.click();
      await expect(clearFilters).toBeEnabled();
      await toggleButton.click();
      await expect(clearFilters).toBeDisabled();
    }
  });
});
