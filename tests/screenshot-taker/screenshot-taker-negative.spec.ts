import { test, expect } from '../../src/fixtures/auth.fixture';
import { ScreenshotTakerPage } from '../../src/pages/ScreenshotTakerPage';

test.describe('Screenshot Taker - Negative Tests', () => {
  test('ST_008 - Search using a nonexistent domain', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await screenshotPage.search(
      'nonexistent-domain-playwright-123456.com'
    );

    await expect(screenshotPage.captureButtons).toHaveCount(0);
  });

  test('ST_009 - Search using special characters', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await screenshotPage.search('!@#$%^&*()');

    await expect(screenshotPage.searchInput).toHaveValue('!@#$%^&*()');
  });

  test('ST_010 - Clear an invalid search value', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await screenshotPage.search('invalid-domain-12345');
    await screenshotPage.clearSearch();

    await expect(screenshotPage.searchInput).toHaveValue('');
    await expect(screenshotPage.captureButtons.first()).toBeVisible();
  });

  test('ST_011 - Verify empty search is accepted', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await screenshotPage.search('');
    await expect(screenshotPage.searchInput).toHaveValue('');
  });

  test('ST_012 - Verify page remains available after invalid search', async ({
    authenticatedPage
  }) => {
    const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

    await screenshotPage.open();

    await screenshotPage.search('invalid-domain-12345');
    await screenshotPage.clearSearch();

    await expect(screenshotPage.heading).toBeVisible();
  });
});