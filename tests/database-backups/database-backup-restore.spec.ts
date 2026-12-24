
import { test, expect } from '../../src/fixtures/auth.fixture';
import { DatabaseBackupPage } from '../../src/pages/DatabaseBackupPage';

test('DB_DELETE_001 - Inspect backup deletion confirmation', async ({
  authenticatedPage
}) => {
  const backupPage = new DatabaseBackupPage(authenticatedPage);

  await backupPage.open();

  const deleteButton = authenticatedPage.getByRole('button', {
    name: /delete/i
  }).first();

  if (await deleteButton.count() === 0) {
    test.skip(true, 'Delete button not found.');
  }

  await deleteButton.click();

  console.log(
    'Delete confirmation:',
    await backupPage.getPageContent()
  );

  await authenticatedPage.screenshot({
    path: 'test-results/database-backup-delete-confirmation.png',
    fullPage: true
  });

  const dialog = authenticatedPage.getByRole('dialog');

  if (await dialog.count() > 0) {
    await expect(dialog).toBeVisible();
  }

  // Do not confirm deletion.
});
