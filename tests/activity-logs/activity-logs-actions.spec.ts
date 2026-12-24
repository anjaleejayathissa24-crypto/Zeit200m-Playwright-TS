
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ActivityLogsPage } from '../../src/pages/ActivityLogsPage';

test('ACTIVITY_LOGS_ACTIONS_001 - Opens and closes activity log details', async ({
  authenticatedPage,
}) => {
  const activityLogs = new ActivityLogsPage(authenticatedPage);
  await activityLogs.open();

  await expect(activityLogs.viewDetailsButtons.first()).toBeVisible();
  await activityLogs.viewDetailsButtons.first().click();

  await expect(activityLogs.detailsDialog).toBeVisible();
  await expect(
    activityLogs.detailsDialog.getByRole('heading', { name: 'Activity Log Details' }),
  ).toBeVisible();

  await activityLogs.detailsDialog
    .getByRole('button', { name: 'Close dialog', exact: true })
    .click();
  await expect(activityLogs.detailsDialog).toBeHidden();
});
