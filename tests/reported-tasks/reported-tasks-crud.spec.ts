import { test, expect } from '../../src/fixtures/auth.fixture';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

test.describe('Reported tasks - CRUD', () => {
  test.skip(!hasTestCredentials || !featureRoutes.reportedTasks, 'Set credentials and REPORTED_TASKS_ROUTE to run this feature test.');
  test('shows task rows and opens edit without saving', async ({ authenticatedPage, pages }) => {
    await expectFeatureHeading(authenticatedPage, featureRoutes.reportedTasks, /reporting tasks/i);
    await expect(pages.reportedTasks.table.locator).toBeVisible();
    await expect(pages.reportedTasks.table.locator.getByRole('columnheader').first()).toBeVisible();

    const dataRows = pages.reportedTasks.table.locator.getByRole('rowgroup').nth(1).getByRole('row');
    const count = await dataRows.count();
    const hasNoTasks = await authenticatedPage
      .getByRole('heading', { name: 'No reporting tasks found' })
      .isVisible();
    if (!count || hasNoTasks) {
      await expect(pages.reportedTasks.addTaskButton()).toBeVisible();
      return;
    }

    const firstRow = dataRows.first();
    const editButton = firstRow.getByRole('button', { name: 'Edit' });
    if (await editButton.count()) {
      await expect(editButton).toBeVisible();
      await expect(firstRow.getByRole('button', { name: 'Delete' })).toBeVisible();
      await editButton.click();

      const dialog = authenticatedPage.getByRole('dialog');
      await expect(dialog).toBeVisible();
      await authenticatedPage.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      return;
    }

    await expect(pages.reportedTasks.addTaskButton()).toBeVisible();
  });
});
