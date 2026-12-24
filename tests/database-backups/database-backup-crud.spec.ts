
import { test, expect } from '../../src/fixtures/auth.fixture';
import { DatabaseBackupPage } from '../../src/pages/DatabaseBackupPage';

test.describe('Database Backup - CRUD', () => {

  test('DB_CRUD_001 - Inspect backup creation form', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    await backupPage.open();

    const createButton = authenticatedPage.getByRole('button', {
      name: /create backup|backup now|new backup|start backup/i
    }).first();

    await expect(createButton).toBeVisible();

    await createButton.click();

    console.log(
      'FORM CONTENT:',
      await backupPage.getPageContent()
    );

    console.log(
      'INPUTS:',
      await authenticatedPage.locator('input').evaluateAll(
        elements => elements.map(element => ({
          type: (element as HTMLInputElement).type,
          name: (element as HTMLInputElement).name,
          placeholder: (element as HTMLInputElement).placeholder
        }))
      )
    );

    console.log(
      'FORM BUTTONS:',
      await backupPage.getButtonNames()
    );

    await authenticatedPage.screenshot({
      path: 'test-results/database-backup-create-form.png',
      fullPage: true
    });
  });

  test('DB_CRUD_002 - Create a manual backup', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    await backupPage.open();

    const before = await backupPage.getPageContent();

    await backupPage.createBackup();

    await authenticatedPage.waitForTimeout(1000);

    console.log(
      'AFTER BACKUP REQUEST:',
      await backupPage.getPageContent()
    );

    const after = await backupPage.getPageContent();

    console.log('Previous content length:', before.length);
    console.log('Current content length:', after.length);

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('DB_CRUD_003 - Verify backup creation feedback', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    await backupPage.open();

    await backupPage.createBackup();

    const feedback = authenticatedPage.locator(
      '[role="alert"], [role="status"]'
    );

    await expect(feedback.first()).toBeVisible({
      timeout: 15000
    });

    console.log(
      'Backup feedback:',
      await feedback.allTextContents()
    );
  });

});
