
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ActivityLogsPage } from '../../src/pages/ActivityLogsPage';

test('ACTIVITY_LOGS_VALIDATION_001 - Prompts for an end date in range mode', async ({
  authenticatedPage,
}) => {
  const activityLogs = new ActivityLogsPage(authenticatedPage);
  await activityLogs.open();

  await activityLogs.dateFilterButton.click();
  const calendar = authenticatedPage.getByRole('dialog', {
    name: 'Date picker calendar',
  });
  await expect(calendar).toBeVisible();
  await calendar.getByRole('button', { name: 'Range', exact: true }).click();

  await expect(calendar.getByText(/Select end/)).toBeVisible();
  await authenticatedPage.keyboard.press('Escape');
  await expect(calendar).toBeHidden();
});
