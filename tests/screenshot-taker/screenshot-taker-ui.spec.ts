import { test, expect } from '../../src/fixtures/auth.fixture';
import { ScreenshotTakerPage } from '../../src/pages/ScreenshotTakerPage';

test.describe('Screenshot Taker - UI Tests', () => {
  test('ST_045 - Verify all main sections are visible', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.heading).toBeVisible();

    await expect(
      authenticatedPage.getByText(/assigned website previews/i)
    ).toBeVisible();

    await expect(
      authenticatedPage.getByText(/scan status/i).first()
    ).toBeVisible();
  });

  test('ST_046 - Verify website preview buttons are visible', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.viewOriginalButtons.first()).toBeVisible();
    await expect(screenshotPage.captureButtons.first()).toBeVisible();
    await expect(screenshotPage.viewOutputButtons.first()).toBeVisible();
  });

  test('ST_047 - Verify search field is enabled', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.searchInput).toBeEnabled();
  });

  test('ST_048 - Verify filter controls are visible', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.brandFilter).toBeVisible();
    await expect(screenshotPage.recordTypeFilter).toBeVisible();
    await expect(screenshotPage.statusFilter).toBeVisible();
  });

  test('ST_049 - Verify page after browser reload', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();
    await authenticatedPage.reload();

    await expect(screenshotPage.heading).toBeVisible();
  });

  test('ST_050 - Verify no horizontal overflow at desktop width', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await authenticatedPage.setViewportSize({
      width: 1440,
      height: 900
    });

    await screenshotPage.open();

    const hasHorizontalOverflow = await authenticatedPage.evaluate(() => {
      return document.documentElement.scrollWidth >
        document.documentElement.clientWidth;
    });

    expect(hasHorizontalOverflow).toBe(false);
  });

  test('ST_051 - Verify page at mobile viewport', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await authenticatedPage.setViewportSize({
      width: 390,
      height: 844
    });

    await screenshotPage.open();

    await expect(screenshotPage.heading).toBeVisible();
  });
});