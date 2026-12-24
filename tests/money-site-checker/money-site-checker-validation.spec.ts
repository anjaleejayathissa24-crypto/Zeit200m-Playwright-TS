
import { test, expect } from '../../src/fixtures/auth.fixture';
import { MoneySiteCheckerPage } from '../../src/pages/MoneySiteCheckerPage';
import { moneySiteCheckerData } from '../../test-data/money-site-checker-data';

test.describe('Money Site Checker - validation', () => {

  test('MSC_VAL_001 - Validate HTTPS URL format', async ({
    authenticatedPage
  }) => {
    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.open();

    await page.enterDomain(
      moneySiteCheckerData.urlFormats[0]
    );

    await expect(page.domainInput).toHaveValue(
      'https://example.com'
    );
  });

  test('MSC_VAL_002 - Validate HTTP URL format', async ({
    authenticatedPage
  }) => {
    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.open();

    await page.enterDomain(
      moneySiteCheckerData.urlFormats[1]
    );

    await expect(page.domainInput).toHaveValue(
      'http://example.com'
    );
  });

  test('MSC_VAL_003 - Validate domain without protocol', async ({
    authenticatedPage
  }) => {
    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.open();

    await page.enterDomain(
      moneySiteCheckerData.urlFormats[2]
    );

    await expect(page.domainInput).toHaveValue(
      'example.com'
    );
  });

  test('MSC_VAL_004 - Validate input with leading and trailing spaces', async ({
    authenticatedPage
  }) => {
    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.open();

    await page.enterDomain('  example.com  ');

    await expect(page.domainInput).toHaveValue(
      '  example.com  '
    );
  });

  test('MSC_VAL_005 - Verify Clear button resets the input', async ({
    authenticatedPage
  }) => {
    const page = new MoneySiteCheckerPage(authenticatedPage);

    await page.open();

    await page.enterDomain('example.com');

    await page.clickClear();

    await expect(page.domainInput).toBeEmpty();
  });

});
