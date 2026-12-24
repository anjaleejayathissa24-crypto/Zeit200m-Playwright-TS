
import { test, expect } from '../../src/fixtures/auth.fixture';
import {
  hasTestCredentials,
  expectFeatureHeading,
  featureRoutes
} from '../support';

test.describe('Reported tasks - validation', () => {
  test.skip(
    !hasTestCredentials || !featureRoutes.reportedTasks,
    'Set credentials and REPORTED_TASKS_ROUTE to run this feature test.'
  );

  test('opens and dismisses the Add Task form without changing data', async ({
    authenticatedPage,
    pages
  }) => {
    await expectFeatureHeading(
      authenticatedPage,
      featureRoutes.reportedTasks,
      /reporting tasks/i
    );

    // Close any announcement dialog that is shown for this account.
    for (let i = 0; i < 6; i++) {
      const announcement = authenticatedPage.getByRole('dialog', { name: 'Announcement' });
      if (!(await announcement.isVisible())) break;
      const gotItButton = announcement.getByRole('button', { name: 'Got it' });
      if (!(await gotItButton.isVisible())) break;
      await gotItButton.click();
    }

    // Open Add Task form
    await pages.reportedTasks.addTaskButton().click();

    const dialog = authenticatedPage.getByRole('dialog');

    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole('textbox').first()
    ).toBeVisible();

    // Close form without saving
    await authenticatedPage.keyboard.press('Escape');

    await expect(dialog).toBeHidden();
  });
});
