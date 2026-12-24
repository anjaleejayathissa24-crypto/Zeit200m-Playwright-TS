
import { test, expect } from '../../src/fixtures/auth.fixture';
import { MoneySiteCheckerPage } from '../../src/pages/MoneySiteCheckerPage';
import { moneySiteCheckerData } from '../../test-data/money-site-checker-data';
import { expectFeatureHeading } from '../support';

test.describe('Money Site Checker - positive', () => {

  test('MSC_POS_001 - Verify Money Site Checker page loads', async ({
    authenticatedPage
  }) => {
    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.open();

    await expect(page.heading).toBeVisible();
    await expect(page.domainInput).toBeVisible();
    await expect(page.checkButton).toBeVisible();
    await expect(page.clearButton).toBeVisible();
  });

  test('MSC_POS_002 - Enter a valid domain', async ({
    authenticatedPage,
    authCredentials
  }) => {
    if (!(await expectFeatureHeading(
      authenticatedPage,
      process.env.MONEY_SITE_CHECKER_ROUTE || '/nawala',
      /domain verification overview|money site checker/i,
      authCredentials
    ))) return;

    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.enterDomain(
      moneySiteCheckerData.validDomains[0]
    );

    await expect(page.domainInput).toHaveValue('google.com');
  });

  test('MSC_POS_003 - Check a valid domain', async ({
    authenticatedPage
  }) => {
    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.open();

    await page.enterDomain(
      moneySiteCheckerData.validDomains[1]
    );

    await expect(page.resultsTable).toBeVisible({
      timeout: 15000
    });
    await expect(page.domainInput).toHaveValue('example.com');
  });

  test('MSC_POS_004 - Clear entered domain', async ({
    authenticatedPage
  }) => {
    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.open();

    await page.enterDomain('google.com');

    await page.clickClear();

    await expect(page.domainInput).toHaveValue('');
  });

});
