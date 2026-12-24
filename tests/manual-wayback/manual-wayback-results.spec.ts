
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ManualWaybackPage } from '../../src/pages/ManualWaybackPage';

test.describe('Manual Wayback - Results Tests', () => {

  test('MW_RES_001 - Verify page remains accessible after submission', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await waybackPage.enterUrl('https://example.com');
    await waybackPage.submit();

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('MW_RES_002 - Verify URL remains available after submission', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await waybackPage.enterUrl('https://example.com');
    await waybackPage.submit();

    await expect(waybackPage.urlInput).toBeVisible();
  });

});
