
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ActivityLogsPage } from '../../src/pages/ActivityLogsPage';

test('ACTIVITY_LOGS_SEARCH_001 - Shows matching state and clears a no-result search', async ({
  authenticatedPage,
}) => {
  const activityLogs = new ActivityLogsPage(authenticatedPage);
  await activityLogs.open();

  await activityLogs.searchInput.fill(`no-matching-activity-log-${Date.now()}`);
  const noResultsHeading = authenticatedPage
    .getByRole('heading', { name: 'No matching activity logs' })
    .filter({ visible: true })
    .first();
  await expect(noResultsHeading).toBeVisible();
  await expect(activityLogs.clearSearchButton).toBeVisible();

  await activityLogs.clearSearchButton.click();
  await expect(activityLogs.searchInput).toHaveValue('');
  await expect(noResultsHeading).toBeHidden();
  await expect(activityLogs.tableRows.first()).toBeVisible();
});
