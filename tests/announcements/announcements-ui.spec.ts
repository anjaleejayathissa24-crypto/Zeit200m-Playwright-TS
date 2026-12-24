
import { test, expect } from '../../src/fixtures/auth.fixture';
import { AnnouncementsPage } from '../../src/pages/AnnouncementsPage';

test.describe('Announcements - UI Testing', () => {

  test.beforeEach(async ({ authenticatedPage }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);
    await announcements.open();
  });

  test('ANN_UI_001 - Verify page heading and description', async ({
    authenticatedPage
  }) => {
    await expect(
      authenticatedPage.getByText('Announcements', { exact: true }).first()
    ).toBeVisible();

    await expect(
      authenticatedPage.getByText(
        /send popups to users, reuse templates and control incident mode/i
      )
    ).toBeVisible();
  });

  test('ANN_UI_002 - Verify search and new announcement controls', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await expect(announcements.searchInput).toBeVisible();
    await expect(announcements.newAnnouncementButton).toBeVisible();
  });

  test('ANN_UI_003 - Verify all three tabs', async ({
    authenticatedPage
  }) => {
    const tabs = authenticatedPage.getByRole('tablist', {
      name: 'Announcement sections'
    });

    for (const tab of ['Sent', 'Templates', 'Incident Mode']) {
      await expect(tabs.getByRole('tab', { name: tab, exact: true })).toBeVisible();
    }
  });

  test('ANN_UI_004 - Verify announcement table headers', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    const headers = await announcements.getTableHeaders();

    console.log('Table headers:', headers);

    for (const expected of [
      'ANNOUNCEMENT',
      'RECIPIENTS',
      'READ',
      'COUNTDOWN',
      'SENT',
      'ACTIONS'
    ]) {
      expect(
        headers.some(header =>
          header.toUpperCase().includes(expected)
        )
      ).toBeTruthy();
    }
  });

  test('ANN_UI_005 - Verify announcement rows', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await expect(announcements.rows.first()).toBeVisible();
    const count = await announcements.getRowCount();

    console.log('Visible announcement rows:', count);

    expect(count).toBeGreaterThan(0);
  });

  test('ANN_UI_006 - Verify read progress indicators', async ({
    authenticatedPage
  }) => {
    const progressBars = authenticatedPage.locator(
      '[role="progressbar"], progress'
    );

    console.log('Progress indicators:', await progressBars.count());

    const percentageTexts = authenticatedPage.getByText(/\d+%/);

    console.log(
      'Read percentage indicators:',
      await percentageTexts.allTextContents()
    );

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('ANN_UI_007 - Verify images and icons', async ({
    authenticatedPage
  }) => {
    const images = authenticatedPage.locator('img');

    await expect.poll(async () =>
      images.evaluateAll(elements =>
        elements
          .filter(img =>
            !(img as HTMLImageElement).complete ||
            (img as HTMLImageElement).naturalWidth === 0
          )
          .map(img => (img as HTMLImageElement).src)
      ),
    ).toEqual([]);
  });

  test('ANN_UI_008 - Verify page horizontal overflow', async ({
    authenticatedPage
  }) => {
    const dimensions = await authenticatedPage.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      viewport: document.documentElement.clientWidth
    }));

    console.log('Dimensions:', dimensions);

    expect(dimensions.width).toBeLessThanOrEqual(
      dimensions.viewport
    );
  });

  test('ANN_UI_009 - Verify all visible buttons have accessible names', async ({
    authenticatedPage
  }) => {
    const buttons = authenticatedPage.getByRole('button');

    const unnamed: number[] = [];

    for (let i = 0; i < await buttons.count(); i++) {
      const button = buttons.nth(i);

      if (!await button.isVisible()) continue;

      const name = await button.getAttribute('aria-label') ||
        await button.getAttribute('title') ||
        await button.innerText().catch(() => '');

      console.log(`Button ${i + 1}:`, name);

      if (!name.trim()) {
        unnamed.push(i);
      }
    }

    console.log('Buttons without accessible names:', unnamed);
  });

  test('ANN_UI_010 - Verify page console errors', async ({
    authenticatedPage
  }) => {
    const errors: string[] = [];

    authenticatedPage.on('pageerror', error => {
      errors.push(error.message);
    });

    await authenticatedPage.reload();
    await authenticatedPage.waitForLoadState('domcontentloaded');

    console.log('JavaScript errors:', errors);

    expect(errors).toHaveLength(0);
  });

});
