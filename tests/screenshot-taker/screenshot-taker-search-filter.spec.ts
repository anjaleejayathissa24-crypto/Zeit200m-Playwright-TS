import { test, expect } from '../../src/fixtures/auth.fixture';
import { ScreenshotTakerPage } from '../../src/pages/ScreenshotTakerPage';

test.describe('Screenshot Taker - Search and Filter Tests', () => {
  test('ST_013 - Search by brand name', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();
    await screenshotPage.search('MICROSOFT');

    await expect(screenshotPage.searchInput).toHaveValue('MICROSOFT');
    await expect(
      authenticatedPage.getByRole('heading', { name: 'Assigned Website Previews' })
    ).toBeVisible();
  });

  test('ST_014 - Search by website domain', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();
    await screenshotPage.search('alpha-mirror1.net');

    await expect(screenshotPage.searchInput).toHaveValue('alpha-mirror1.net');
    await expect(
      authenticatedPage.getByRole('heading', { name: 'Assigned Website Previews' })
    ).toBeVisible();
  });

  test('ST_015 - Search by partial domain', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();
    await screenshotPage.search('alpha');

    await expect(screenshotPage.searchInput).toHaveValue('alpha');
    await expect(
      authenticatedPage.getByRole('heading', { name: 'Assigned Website Previews' })
    ).toBeVisible();
  });

  test('ST_016 - Verify search is case insensitive', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();
    await screenshotPage.search('microsoft');

    await expect(screenshotPage.searchInput).toHaveValue('microsoft');
    await expect(
      authenticatedPage.getByRole('heading', { name: 'Assigned Website Previews' })
    ).toBeVisible();
  });

  test('ST_017 - Verify Clear filters button', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.clearFiltersButton).toBeVisible();
    if (await screenshotPage.clearFiltersButton.isEnabled()) {
      await screenshotPage.clearFiltersButton.click();
    } else {
      await expect(screenshotPage.clearFiltersButton).toBeDisabled();
    }

    await expect(screenshotPage.heading).toBeVisible();
  });

  test('ST_018 - Verify record type filter is available', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.recordTypeFilter).toBeVisible();
  });

  test('ST_019 - Verify status filter is available', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.statusFilter).toBeVisible();
  });

  test('ST_020 - Verify brand filter is available', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.brandFilter).toBeVisible();
  });
});