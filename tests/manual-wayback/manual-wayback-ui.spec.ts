
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ManualWaybackPage } from '../../src/pages/ManualWaybackPage';

test.describe('Manual Wayback - UI Tests', () => {

  test('MW_UI_001 - Verify page is displayed', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('MW_UI_002 - Verify URL input is visible', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await expect(waybackPage.urlInput).toBeVisible();
  });

  test('MW_UI_003 - Verify submit button is visible', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await expect(waybackPage.submitButton).toBeVisible();
  });

});
