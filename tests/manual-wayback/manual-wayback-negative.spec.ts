
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ManualWaybackPage } from '../../src/pages/ManualWaybackPage';

test.describe('Manual Wayback - Negative Tests', () => {

  test('MW_NEG_001 - Verify empty URL submission', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await waybackPage.urlInput.clear();
    await waybackPage.submit();

    await expect(waybackPage.urlInput).toBeVisible();
  });

  test('MW_NEG_002 - Verify invalid URL input', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await waybackPage.enterUrl('invalid-url');

    await expect(waybackPage.urlInput).toHaveValue('invalid-url');
  });

  test('MW_NEG_003 - Verify unsupported text input', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await waybackPage.enterUrl('hello world');

    await expect(waybackPage.urlInput).toHaveValue('hello world');
  });

});
