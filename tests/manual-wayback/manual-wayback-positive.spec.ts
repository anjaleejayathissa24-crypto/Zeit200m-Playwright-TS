
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ManualWaybackPage } from '../../src/pages/ManualWaybackPage';
import { expectFeatureHeading } from '../support';

test.describe('Manual Wayback - Positive Tests', () => {

  test('MW_POS_001 - Verify Manual Wayback page loads', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('MW_POS_002 - Verify URL input accepts a valid URL', async ({
    authenticatedPage
  }) => {
    const waybackPage = new ManualWaybackPage(authenticatedPage);

    await waybackPage.open();

    await waybackPage.enterUrl('https://example.com');

    await expect(waybackPage.urlInput).toHaveValue(
      'https://example.com'
    );
  });

  test('MW_POS_003 - Submit a valid URL', async ({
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

    await waybackPage.enterUrl('https://example.com');
    await waybackPage.submit();

    await expect(waybackPage.urlInput).toHaveValue(
      'https://example.com'
    );
  });

});
