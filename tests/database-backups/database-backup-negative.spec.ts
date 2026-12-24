
import { test, expect, Page } from '@playwright/test';

class DatabaseBackupPage {
  readonly rows;

  constructor(private readonly page: Page) {
    this.rows = page.locator('table tbody tr');
  }

  async open() {
    await this.page.goto('/database-backups');
  }
}

test.describe('Database Backup - Negative Tests', () => {

  test('DB_NEG_001 - Inspect required fields', async ({
    page
  }) => {
    const backupPage = new DatabaseBackupPage(page);

    await backupPage.open();

    console.log(
      'Required inputs:',
      await page.locator(
        'input:required, select:required, textarea:required'
      ).count()
    );
  });

  test('DB_NEG_002 - Inspect invalid date validation', async ({
    page
  }) => {
    const backupPage = new DatabaseBackupPage(page);

    await backupPage.open();

    const dateInputs = page.locator(
      'input[type="date"], input[type="datetime-local"]'
    );

    console.log('Date inputs:', await dateInputs.count());

    if (await dateInputs.count() > 0) {
      const input = dateInputs.first();

      await expect(input).toBeVisible();

      console.log(
        'Date input required:',
        await input.getAttribute('required')
      );
    }
  });

  test('DB_NEG_003 - Inspect empty search behavior', async ({
    page
  }) => {
    const backupPage = new DatabaseBackupPage(page);

    await backupPage.open();

    const search = page.getByPlaceholder(/search/i).first();

    if (await search.count() > 0) {
      await search.fill('non_existing_backup_987654');

      await expect(search).toHaveValue(
        'non_existing_backup_987654'
      );

      console.log(
        'Filtered records:',
        await backupPage.rows.count()
      );

      await search.clear();
    }
  });

  test('DB_NEG_004 - Verify unavailable backup actions are handled', async ({
    page
  }) => {
    const backupPage = new DatabaseBackupPage(page);

    await backupPage.open();

    const disabledButtons = page.locator(
      'button:disabled'
    );

    console.log(
      'Disabled buttons:',
      await disabledButtons.count()
    );

    for (let i = 0; i < await disabledButtons.count(); i++) {
      console.log(
        'Disabled button:',
        await disabledButtons.nth(i).innerText().catch(() => '')
      );
    }
  });

});
