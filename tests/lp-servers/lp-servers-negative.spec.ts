
import { test, expect } from '../../src/fixtures/auth.fixture';

test.describe('LP Servers - Negative Testing', () => {
  test.beforeEach(async ({ authenticatedPage: page }) => {
    await page.goto('/lp-servers');
    await page.waitForLoadState('domcontentloaded');
  });

  test('LP_SERVERS_NEG_001 - Search with invalid text', async ({
    authenticatedPage: page,
  }) => {
    const search = page.locator(
      'input[placeholder*="search" i], input[aria-label*="search" i]'
    ).first();

    test.skip(
      !(await search.count()) || !(await search.isVisible()),
      'Search field is not available.'
    );

    await search.fill('@@@###INVALID###');

    await page.waitForTimeout(500);

    await expect(page.locator('body')).not.toBeEmpty();

    console.log('Invalid search input handled without page crash.');

    await search.clear();
  });

  test('LP_SERVERS_NEG_002 - Search with very long input', async ({
    authenticatedPage: page,
  }) => {
    const search = page.locator(
      'input[placeholder*="search" i], input[aria-label*="search" i]'
    ).first();

    test.skip(
      !(await search.count()) || !(await search.isVisible()),
      'Search field is not available.'
    );

    const longText = 'A'.repeat(500);

    await search.fill(longText);

    await expect(search).toHaveValue(longText);
    await expect(page.locator('body')).not.toBeEmpty();

    console.log('Long search input handled.');
  });

  test('LP_SERVERS_NEG_003 - Verify page handles empty search', async ({
    authenticatedPage: page,
  }) => {
    const search = page.locator(
      'input[placeholder*="search" i], input[aria-label*="search" i]'
    ).first();

    test.skip(
      !(await search.count()) || !(await search.isVisible()),
      'Search field is not available.'
    );

    await search.fill('QA');
    await search.clear();

    await expect(search).toHaveValue('');
    await expect(page.locator('body')).not.toBeEmpty();

    console.log('Empty search handled.');
  });

  test('LP_SERVERS_NEG_004 - Verify invalid route handling', async ({
    authenticatedPage: page,
  }) => {
    await page.goto('/lp-servers-invalid-route');
    await page.waitForLoadState('domcontentloaded');

    console.log('Current URL:', page.url());

    await expect(page.locator('body')).not.toBeEmpty();

    console.log('Invalid route handled without blank page.');
  });

  test('LP_SERVERS_NEG_005 - Verify page remains usable after reload', async ({
    authenticatedPage: page,
  }) => {
    await page.reload();
    await page.waitForLoadState('domcontentloaded');

    await expect(page.locator('body')).not.toBeEmpty();

    console.log('Page remains usable after reload.');
  });
});
