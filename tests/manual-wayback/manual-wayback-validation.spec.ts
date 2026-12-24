
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ManualWaybackPage } from '../../src/pages/ManualWaybackPage';
import { expectFeatureHeading } from '../support';

test.describe('Manual Wayback - Validation Tests', () => {

  test('MW_VAL_001 - Verify URL field is visible', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await expect(waybackPage.urlInput).toBeVisible();
  });

  test('MW_VAL_002 - Verify URL field accepts HTTPS URL', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await waybackPage.enterUrl('https://example.com');

    await expect(waybackPage.urlInput).toHaveValue(
      'https://example.com'
    );
  });

  test('MW_VAL_003 - Verify URL field accepts HTTP URL', async ({
    authenticatedPage,
    authCredentials
  }) => {
    if (!(await expectFeatureHeading(
      authenticatedPage,
      process.env.MANUAL_WAYBACK_ROUTE || '/do-wayback',
      /manual wayback|wayback/i,
      authCredentials
    ))) return;

    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.enterUrl('http://example.com');

    await expect(waybackPage.urlInput).toHaveValue(
      'http://example.com'
    );
  });

});
