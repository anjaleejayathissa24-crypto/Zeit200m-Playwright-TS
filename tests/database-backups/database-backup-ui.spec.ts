
import { test, expect } from '../../src/fixtures/auth.fixture';
import { DatabaseBackupPage } from '../../src/pages/DatabaseBackupPage';

test.describe('Database Backup - UI Tests', () => {

  test.beforeEach(async ({ authenticatedPage }) => {
    await new DatabaseBackupPage(authenticatedPage).open();
  });

  test('DB_UI_001 - Verify page heading', async ({
    authenticatedPage
  }) => {
    await expect(
      authenticatedPage.locator('h1, h2').first()
    ).toBeVisible();
  });

  test('DB_UI_002 - Verify all visible buttons', async ({
    authenticatedPage
  }) => {
    const buttons = authenticatedPage.getByRole('button');

    const count = await buttons.count();

    console.log('Total buttons:', count);

    for (let i = 0; i < count; i++) {
      const button = buttons.nth(i);

      if (!await button.isVisible()) continue;

      console.log({
        index: i + 1,
        text: await button.innerText().catch(() => ''),
        title: await button.getAttribute('title'),
        ariaLabel: await button.getAttribute('aria-label'),
        enabled: await button.isEnabled()
      });
    }

    expect(count).toBeGreaterThan(0);
  });

  test('DB_UI_003 - Verify input fields', async ({
    authenticatedPage
  }) => {
    const inputs = authenticatedPage.locator('input');

    console.log('Input count:', await inputs.count());

    for (let i = 0; i < await inputs.count(); i++) {
      console.log({
        type: await inputs.nth(i).getAttribute('type'),
        placeholder: await inputs.nth(i).getAttribute('placeholder'),
        visible: await inputs.nth(i).isVisible()
      });
    }
  });

  test('DB_UI_004 - Verify dropdowns', async ({
    authenticatedPage
  }) => {
    const selects = authenticatedPage.locator('select');

    console.log('Dropdown count:', await selects.count());

    for (let i = 0; i < await selects.count(); i++) {
      console.log(
        'Dropdown options:',
        await selects.nth(i).locator('option').allTextContents()
      );
    }
  });

  test('DB_UI_005 - Verify table headers', async ({
    authenticatedPage
  }) => {
    const backupPage = new DatabaseBackupPage(authenticatedPage);

    if (await backupPage.tables.count() === 0) {
      test.skip(true, 'No HTML table found. Inspect custom table layout.');
    }

    const headers = await backupPage.getTableHeaders();

    console.log('Table headers:', headers);

    expect(headers.length).toBeGreaterThan(0);
  });

  test('DB_UI_006 - Verify page horizontal overflow', async ({
    authenticatedPage
  }) => {
    const dimensions = await authenticatedPage.evaluate(() => ({
      pageWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth
    }));

    console.log(dimensions);

    expect(dimensions.pageWidth).toBeLessThanOrEqual(
      dimensions.viewportWidth
    );
  });

  test('DB_UI_007 - Check broken images', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.waitForFunction(
      () => Array.from(document.images).every(image => image.complete),
      undefined,
      { timeout: 10_000 }
    );

    const brokenImages = await authenticatedPage.locator('img')
      .evaluateAll(images =>
        images
          .filter(image =>
            !(image as HTMLImageElement).complete ||
            (image as HTMLImageElement).naturalWidth === 0
          )
          .map(image => (image as HTMLImageElement).src)
      );

    console.log('Broken images:', brokenImages);

    expect(brokenImages).toHaveLength(0);
  });

  test('DB_UI_008 - Capture page screenshot', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.screenshot({
      path: 'test-results/database-backup-ui.png',
      fullPage: true
    });

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

});
