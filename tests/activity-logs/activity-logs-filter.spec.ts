
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ActivityLogsPage } from '../../src/pages/ActivityLogsPage';

test('ACTIVITY_LOGS_FILTER_001 - Filters and clears logs by action', async ({
  authenticatedPage,
}) => {
  const activityLogs = new ActivityLogsPage(authenticatedPage);
  await activityLogs.open();

  await activityLogs.actionFilterButton.click();
  const createOption = authenticatedPage.getByRole('option', {
    name: 'Create',
    exact: true,
  });
  await expect(createOption).toBeVisible();
  await createOption.click();

  await expect(activityLogs.actionFilterButton).toHaveText('Create');
  await expect(activityLogs.clearFiltersButton).toBeEnabled();

  const visibleActionCells = activityLogs.tableRows
    .locator('td:nth-child(4)')
    .filter({ visible: true });
  await expect(visibleActionCells.first()).toHaveText('Created');
  const actionLabels = await visibleActionCells.allTextContents();
  expect(actionLabels.length).toBeGreaterThan(0);
  expect(actionLabels.every((label) => label.trim() === 'Created')).toBe(true);

  await activityLogs.clearFiltersButton.click();
  await expect(activityLogs.actionFilterButton).toHaveText('All Actions');
  await expect(activityLogs.clearFiltersButton).toBeDisabled();
  await expect(activityLogs.tableRows.first()).toBeVisible();
});
