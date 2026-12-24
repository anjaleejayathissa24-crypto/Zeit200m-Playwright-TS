import { test, expect } from '../../src/fixtures/auth.fixture';
import { ScreenshotTakerPage } from '../../src/pages/ScreenshotTakerPage';

test.describe('Screenshot Taker - History Tests', () => {
  test('ST_040 - Verify View History button', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.viewHistoryButton).toBeVisible();
  });

  test('ST_041 - Open scan history', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await screenshotPage.viewHistoryButton.click();

    await expect(screenshotPage.heading).toBeVisible();
  });

  test('ST_042 - Verify Additional Info and History button', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.additionalInfoButton).toBeVisible();
  });

  test('ST_043 - Open Additional Info and History', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await screenshotPage.additionalInfoButton.click();

    await expect(screenshotPage.heading).toBeVisible();
  });

  test('ST_044 - Open System Status information', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await screenshotPage.systemStatusButton.click();

    await expect(screenshotPage.heading).toBeVisible();
  });
});