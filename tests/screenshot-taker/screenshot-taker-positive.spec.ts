import { test, expect } from '../../src/fixtures/auth.fixture';
import { ScreenshotTakerPage } from '../../src/pages/ScreenshotTakerPage';

test.describe('Screenshot Taker - Positive Tests', () => {
  test('ST_001 - Verify Screenshot Taker page loads', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.heading).toBeVisible();
  });

  test('ST_002 - Verify main page controls', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.refreshButton).toBeVisible();
    await expect(screenshotPage.systemStatusButton).toBeVisible();
    await expect(screenshotPage.additionalInfoButton).toBeVisible();
  });

  test('ST_003 - Verify schedule summary is displayed', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(
      authenticatedPage.getByText(/auto schedule/i).first()
    ).toBeVisible();

    await expect(
      authenticatedPage.getByText(/scan status/i).first()
    ).toBeVisible();

    await expect(
      authenticatedPage.getByText(/progress/i).first()
    ).toBeVisible();

    await expect(
      authenticatedPage.getByText(/next scan in/i).first()
    ).toBeVisible();
  });

  test('ST_004 - Verify website preview section', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(
      authenticatedPage.getByText(/assigned website previews/i)
    ).toBeVisible();

    await expect(
      screenshotPage.captureButtons.first()
    ).toBeVisible();
  });

  test('ST_005 - Verify website card action buttons', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(
      screenshotPage.viewOriginalButtons.first()
    ).toBeVisible();

    await expect(
      screenshotPage.captureButtons.first()
    ).toBeVisible();

    await expect(
      screenshotPage.removeButtons.first()
    ).toBeVisible();

    await expect(
      screenshotPage.viewOutputButtons.first()
    ).toBeVisible();
  });

  test('ST_006 - Verify Refresh button works', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();
    await screenshotPage.refresh();

    await expect(screenshotPage.heading).toBeVisible();
  });

  test('ST_007 - Verify search field is available', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await expect(screenshotPage.searchInput).toBeVisible();
    await expect(screenshotPage.searchInput).toBeEnabled();
  });
});