
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ActivityLogsPage } from '../../src/pages/ActivityLogsPage';

test('ACTIVITY_LOGS_TABLE_001 - Inspect activity log table', async ({
  authenticatedPage,
}) => {
  const activityLogs = new ActivityLogsPage(authenticatedPage);

  await activityLogs.open();
  await expect(activityLogs.table).toBeVisible();
  await expect(activityLogs.tableHeaders).toHaveText([
    '',
    /^Date & Time$/i,
    /^User \/ Performed By$/i,
    /^Action$/i,
    /^Activity \/ Description$/i,
    /^Resource \/ Module$/i,
    /^Actions$/i,
  ]);
  expect(await activityLogs.tableRows.count()).toBeGreaterThan(0);
  await expect(activityLogs.tableRows.first()).toBeVisible();
});
