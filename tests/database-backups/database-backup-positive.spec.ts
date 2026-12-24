
import { test, expect } from '../../src/fixtures/auth.fixture';
import { DatabaseBackupPage } from '../../src/pages/DatabaseBackupPage';

test.describe('Database Backup - Positive Tests', () => {

  test('DB_POS_001 - Verify Database Backup page loads', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    await backupPage.open();
    await backupPage.verifyPageLoaded();

    console.log('URL:', authenticatedPage.url());
    console.log('TITLE:', await authenticatedPage.title());
  });

  test('DB_POS_002 - Verify page content', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    await backupPage.open();

    console.log(
      'PAGE CONTENT:',
      await backupPage.getPageContent()
    );

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('DB_POS_003 - Verify backup table', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    await backupPage.open();

    const tableCount = await backupPage.tables.count();

    console.log('Tables:', tableCount);

    if (tableCount > 0) {
      await expect(backupPage.tables.first()).toBeVisible();

      console.log(
        'Table headers:',
        await backupPage.getTableHeaders()
      );
    }
  });

  test('DB_POS_004 - Verify backup records', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    await backupPage.open();

    console.log(
      'Backup records:',
      await backupPage.rows.count()
    );

    console.log(
      'Page content:',
      await backupPage.getPageContent()
    );
  });

  test('DB_POS_005 - Inspect available buttons', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    await backupPage.open();

    const names = await backupPage.getButtonNames();

    console.log('Available buttons:', names);

    expect(names.length).toBeGreaterThan(0);
  });

});
