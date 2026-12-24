
import { test, expect } from '../../src/fixtures/auth.fixture';
import { DatabaseBackupPage } from '../../src/pages/DatabaseBackupPage';
import type { Download } from '@playwright/test';

test.describe('Database Backup - Download', () => {

  test('DB_DOWNLOAD_001 - Inspect download buttons', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    await backupPage.open();

    const downloadButtons = authenticatedPage.locator(
      'button[aria-label*="download" i], ' +
      'button[title*="download" i], ' +
      'a[download]'
    );

    console.log(
      'Download controls:',
      await downloadButtons.count()
    );

    for (let i = 0; i < await downloadButtons.count(); i++) {
      console.log({
        index: i + 1,
        title: await downloadButtons.nth(i).getAttribute('title'),
        ariaLabel: await downloadButtons.nth(i).getAttribute('aria-label')
      });
    }
  });

  test('DB_DOWNLOAD_002 - Download an existing backup', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    await backupPage.open();
    const firstDownloadButton = backupPage.rows
      .getByRole('button', { name: /^Save backup$/i })
      .first();
    await expect(firstDownloadButton).toBeVisible({ timeout: 15_000 });

    const rowCount = await backupPage.rows.count();
    let download: Download | undefined;

    for (let index = 0; index < rowCount; index += 1) {
      const downloadButton = backupPage.rows.nth(index).getByRole('button', {
        name: /^Save backup$/i,
      });

      if (!(await downloadButton.isVisible())) {
        continue;
      }

      const downloadPromise = authenticatedPage.waitForEvent('download');
      const responsePromise = authenticatedPage.waitForResponse(
        (response) =>
          response.url().includes('/api/database-backups/') &&
          response.url().includes('/download'),
      );

      await downloadButton.click();
      const response = await responsePromise;

      if (response.status() === 200) {
        download = await downloadPromise;
        break;
      }
    }

    if (!download) {
      throw new Error('No available backup archive could be downloaded.');
    }

    console.log('Downloaded file:', download.suggestedFilename());

    expect(download.suggestedFilename().length).toBeGreaterThan(0);

    expect(await download.failure()).toBeNull();
  });

});
