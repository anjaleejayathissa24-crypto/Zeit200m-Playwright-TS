
import { test, expect } from '../../src/fixtures/auth.fixture';

test.describe('LP Servers - Positive Testing', () => {
  test.beforeEach(async ({ authenticatedPage: page }) => {
    await page.goto('/lp-servers');
    await page.waitForLoadState('domcontentloaded');
  });

  test('LP_SERVERS_POS_001 - Verify LP Servers page loads', async ({
    authenticatedPage: page,
  }) => {
    await expect(page).toHaveURL(/lp-servers/);
    await expect(page.locator('body')).not.toBeEmpty();

    console.log('LP Servers page loaded successfully.');
  });

  test('LP_SERVERS_POS_002 - Verify page headings', async ({
    authenticatedPage: page,
  }) => {
    const headings = page.locator('h1, h2, h3');

    await expect(headings.first()).toBeVisible();

    console.log('Headings:', await headings.allTextContents());
  });

  test('LP_SERVERS_POS_003 - Verify available action buttons', async ({
    authenticatedPage: page,
  }) => {
    const buttons = page.getByRole('button');

    await expect(buttons.first()).toBeVisible();
    console.log('Available buttons:', await buttons.allTextContents());

    expect(await buttons.count()).toBeGreaterThan(0);
  });

  test('LP_SERVERS_POS_004 - Verify LP Servers table', async ({
    authenticatedPage: page,
  }) => {
    const table = page.locator('table');

    if (await table.count() > 0) {
      await expect(table.first()).toBeVisible();

      console.log('Table headers:',
        await table.first().locator('thead').allTextContents());

      console.log('Server records:',
        await table.first().locator('tbody tr').count());
    } else {
      console.log('No HTML table detected. Check diagnostic output for alternative list layout.');
    }
  });

  test('LP_SERVERS_POS_005 - Verify search field', async ({
    authenticatedPage: page,
  }) => {
    const search = page.locator(
      'input[placeholder*="search" i], input[aria-label*="search" i]'
    ).first();

    if (await search.count() > 0 && await search.isVisible()) {
      await search.fill('QA');
      await expect(search).toHaveValue('QA');

      await search.clear();
      await expect(search).toHaveValue('');

      console.log('Search field accepts and clears text.');
    } else {
      console.log('Search field not detected.');
    }
  });

  test('LP_SERVERS_POS_006 - Verify page refresh', async ({
    authenticatedPage: page,
  }) => {
    await page.reload();
    await page.waitForLoadState('domcontentloaded');

    await expect(page).toHaveURL(/lp-servers/);
    await expect(page.locator('body')).not.toBeEmpty();

    console.log('LP Servers page refresh successful.');
  });
});
