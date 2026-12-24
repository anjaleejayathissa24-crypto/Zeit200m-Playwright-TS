import { test, expect } from '../../src/fixtures/auth.fixture';
import { ScreenshotTakerPage } from '../../src/pages/ScreenshotTakerPage';

test.describe('Screenshot Taker - Scheduling Tests', () => {
  test('ST_027 - Verify initial schedule information', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(
      authenticatedPage.getByText(/auto schedule/i).first()
    ).toBeVisible();

    await expect(
      authenticatedPage.getByText(/next scan in/i).first()
    ).toBeVisible();
  });

  test('ST_028 - Verify Start Schedule button is displayed', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.startScheduleButton).toBeVisible();
    await expect(screenshotPage.startScheduleButton).toBeEnabled();
  });

  test('ST_029 - Start automatic screenshot schedule', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await screenshotPage.startScheduleButton.click();

    // The page should remain functional after the schedule action.
    await expect(screenshotPage.heading).toBeVisible();
  });

  test('ST_030 - Verify scan status information', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(
      authenticatedPage.getByText(/scan status/i).first()
    ).toBeVisible();
  });

  test('ST_031 - Verify progress information', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(
      authenticatedPage.getByText(/progress/i).first()
    ).toBeVisible();
  });

  test('ST_032 - Verify schedule information after refresh', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();
    await screenshotPage.refresh();

    await expect(
      authenticatedPage.getByText(/auto schedule/i).first()
    ).toBeVisible();
  });
});