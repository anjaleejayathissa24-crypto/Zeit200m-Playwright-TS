
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ActivityLogsPage } from '../../src/pages/ActivityLogsPage';

test('ACTIVITY_LOGS_UI_001 - Shows the loaded activity log controls', async ({
  authenticatedPage,
}) => {
  const activityLogs = new ActivityLogsPage(authenticatedPage);
  await activityLogs.open();

  await expect(authenticatedPage).toHaveTitle(/Activity Logs/);
  await expect(authenticatedPage.getByRole('heading', { name: 'Activity Logs' }))
    .toBeVisible();
  await expect(activityLogs.searchInput).toBeVisible();
  await expect(activityLogs.refreshButton).toBeVisible();
  await expect(activityLogs.downloadArchiveButton).toBeVisible();
  await expect(activityLogs.actionFilterButton).toBeVisible();
  await expect(activityLogs.dateFilterButton).toBeVisible();
  await expect(activityLogs.table).toBeVisible();
});
