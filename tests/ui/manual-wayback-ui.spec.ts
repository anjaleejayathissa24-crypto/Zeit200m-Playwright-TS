
import { test, expect } from '../../src/fixtures/auth.fixture';
import type { Locator, Page } from '@playwright/test';

async function openAddBatchDialog(page: Page): Promise<Locator> {
  const dialog = page.getByRole('dialog');
  await page.getByRole('button', { name: 'Add Batch', exact: true }).click();
  await expect(dialog).toBeVisible();
  return dialog;
}

function getDomainsField(dialog: Locator): Locator {
  return dialog.getByPlaceholder(/Enter one domain per line/i);
}

test.describe('Manual Wayback - UI Testing', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    await authenticatedPage.goto('/do-wayback');
    await authenticatedPage.waitForLoadState('domcontentloaded');
  });

  test('MW_UI_001 - Verify Manual Wayback page loads', async ({
    authenticatedPage,
  }) => {
    await expect(authenticatedPage).not.toHaveURL(/\/login/);
    await expect(authenticatedPage.locator('main').first()).toBeVisible();

    await expect(authenticatedPage.locator('body')).not.toContainText(
      /Internal Server Error|Application error/i
    );
  });

  test('MW_UI_002 - Verify page heading', async ({
    authenticatedPage,
  }) => {
    await expect(
      authenticatedPage.getByRole('heading').first()
    ).toBeVisible();
  });

  test('MW_UI_003 - Verify add-batch domains field', async ({
    authenticatedPage,
  }) => {
    const dialog = await openAddBatchDialog(authenticatedPage);
    const domainsField = getDomainsField(dialog);

    await expect(domainsField).toBeVisible();
    await expect(domainsField).toBeEnabled();
  });

  test('MW_UI_004 - Verify buttons are visible', async ({
    authenticatedPage,
  }) => {
    const buttons = authenticatedPage.getByRole('button');

    await expect(buttons.first()).toBeVisible();

    expect(await buttons.count()).toBeGreaterThan(0);
  });

  test('MW_UI_005 - Verify domains field accepts text', async ({
    authenticatedPage,
  }) => {
    const dialog = await openAddBatchDialog(authenticatedPage);
    const domainsField = getDomainsField(dialog);

    await expect(domainsField).toBeVisible();

    await domainsField.fill('https://example.com');

    await expect(domainsField).toHaveValue('https://example.com');
  });

  test('MW_UI_006 - Verify empty domains are rejected', async ({
    authenticatedPage,
  }) => {
    const dialog = await openAddBatchDialog(authenticatedPage);
    const domainsField = getDomainsField(dialog);
    const createButton = dialog.getByRole('button', {
      name: 'Create',
      exact: true,
    });

    await expect(domainsField).toHaveValue('');
    await expect(createButton).toBeDisabled();
  });

  test('MW_UI_007 - Verify page has no horizontal overflow', async ({
    authenticatedPage,
  }) => {
    const hasOverflow = await authenticatedPage.evaluate(() => {
      return document.documentElement.scrollWidth >
        document.documentElement.clientWidth;
    });

    expect(hasOverflow).toBe(false);
  });
});
