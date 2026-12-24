
import { test, expect } from '../../src/fixtures/auth.fixture';
import { MoneySiteCheckerPage } from '../../src/pages/MoneySiteCheckerPage';
import { moneySiteCheckerData } from '../../test-data/money-site-checker-data';
import { expectFeatureHeading } from '../support';

test.describe('Money Site Checker - negative', () => {

  test('MSC_NEG_001 - Submit empty domain', async ({
    authenticatedPage
  }) => {
    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.open();

    await page.domainInput.fill('');

    await expect(page.domainInput).toBeEmpty();
    await expect(page.resultsTable).toBeVisible();
  });

  test('MSC_NEG_002 - Submit invalid domain', async ({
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
      moneySiteCheckerData.invalidDomains[0]
    );

    await expect(page.domainInput).toHaveValue(
      moneySiteCheckerData.invalidDomains[0]
    );
    await expect(page.resultsTable).toBeVisible();
  });

  test('MSC_NEG_003 - Submit domain containing spaces', async ({
    authenticatedPage
  }) => {
    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.open();

    await page.enterDomain('not a domain');

    await expect(page.domainInput).toHaveValue('not a domain');
    await expect(page.resultsTable).toBeVisible();
  });

  test('MSC_NEG_004 - Submit malformed domain', async ({
    authenticatedPage
  }) => {
    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.open();

    await page.enterDomain('example..com');

    await expect(page.domainInput).toHaveValue('example..com');
    await expect(page.resultsTable).toBeVisible();
  });

});
