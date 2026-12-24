import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Reported tasks - positive', () => {
  test.skip(!hasTestCredentials || !featureRoutes.reportedTasks, 'Set credentials and REPORTED_TASKS_ROUTE to run this feature test.');
  test('renders the Reporting Tasks page and its main controls', async ({ authenticatedPage, pages }) => {
    await expectFeatureHeading(authenticatedPage, featureRoutes.reportedTasks, /reporting tasks/i);

    await expect(pages.reportedTasks.heading()).toBeVisible();
    await expect(pages.reportedTasks.addTaskButton()).toBeVisible();
    await expect(pages.reportedTasks.trackButton()).toBeVisible();
    await expect(pages.reportedTasks.archivesButton()).toBeVisible();
    await expect(pages.reportedTasks.toolsAndGuideButton()).toBeVisible();

    const filters = pages.reportedTasks.filters();
    await expect(pages.reportedTasks.searchBar.locator).toBeVisible();
    await expect(pages.reportedTasks.searchBar.locator).toHaveAttribute('id', 'rt-search');
    await expect(pages.reportedTasks.brandFilterButton()).toBeVisible();
    await expect(pages.reportedTasks.issueTypeFilterButton()).toBeVisible();
    await expect(pages.reportedTasks.creatorFilterButton()).toBeVisible();
    await expect(filters.getByRole('button', { name: 'Only DDoS' })).toBeVisible();
    await expect(filters.getByRole('button', { name: 'Repeating URLs' })).toBeVisible();
    await expect(pages.reportedTasks.onlyDdosToggle()).toHaveCount(1);
    await expect(pages.reportedTasks.repeatingUrlsToggle()).toHaveCount(1);

 await expect(
  pages.reportedTasks.table.locator.getByRole('columnheader')
).toHaveText([
  'Brand',
  'URL',
  'Rank',
  'Issue Type',
  'Evidence',
  'Status',
  'Added',
]);
  });
});
