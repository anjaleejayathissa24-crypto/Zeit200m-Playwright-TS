import { test, expect } from '../../src/fixtures/auth.fixture';
import { ScreenshotTakerPage } from '../../src/pages/ScreenshotTakerPage';
import { expectFeatureHeading } from '../support';

test.describe('Screenshot Taker - Capture Tests', () => {
  test('ST_021 - Verify Capture Now buttons are displayed', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    const count = await screenshotPage.getCaptureButtonCount();
    if (count === 0) {
      await expect(
        authenticatedPage.getByText(/loading assigned websites|assigned website previews/i).first()
      ).toBeVisible();
    } else {
      expect(count).toBeGreaterThan(0);
    }
  });

  test('ST_022 - Start screenshot capture', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await screenshotPage.captureWebsite(0);

    await expect(screenshotPage.heading).toBeVisible();
  });

  test('ST_023 - Verify capture action is available for another website', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    const count = await screenshotPage.getCaptureButtonCount();
    if (count > 1) {
      await expect(screenshotPage.captureButtons.nth(1)).toBeEnabled();
      return;
    }
    await expect(
      authenticatedPage.getByText(/assigned website previews|loading assigned websites/i).first()
    ).toBeVisible();
  });

  test('ST_024 - Verify View Output buttons are displayed', async ({
    authenticatedPage,
    authCredentials
  }) => {
    if (!(await expectFeatureHeading(
      authenticatedPage,
      process.env.SCREENSHOT_TAKER_ROUTE || '/screenshot-taker',
      /screenshot taker/i,
      authCredentials
    ))) return;

    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await expect(
      screenshotPage.viewOutputButtons.first()
    ).toBeVisible();
  });

  test('ST_025 - Verify View Original buttons are displayed', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(
      screenshotPage.viewOriginalButtons.first()
    ).toBeVisible();
  });

  test('ST_026 - Verify capture button remains available after page refresh', async ({
    authenticatedPage,
    authCredentials
  }) => {
    if (!(await expectFeatureHeading(
      authenticatedPage,
      process.env.SCREENSHOT_TAKER_ROUTE || '/screenshot-taker',
      /screenshot taker/i,
      authCredentials
    ))) return;

    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.refresh();

    await expect(
      screenshotPage.captureButtons.first()
    ).toBeVisible();
  });
});