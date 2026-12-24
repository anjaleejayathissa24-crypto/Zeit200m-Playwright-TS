
import { test, expect } from '../../src/fixtures/auth.fixture';
import { AnnouncementsPage } from '../../src/pages/AnnouncementsPage';

test.describe('Announcements - Row Actions', () => {

  test('ANN_ACTION_001 - Verify action buttons in announcement rows', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    const rows = announcements.rows;
    await expect(rows.first()).toBeVisible();

    const rowActions = await rows.evaluateAll(tableRows =>
      tableRows.map(row =>
        Array.from(row.querySelectorAll('button')).map(button => ({
          accessibleName: (
            button.getAttribute('aria-label') ||
            button.getAttribute('title') ||
            button.textContent ||
            ''
          ).trim(),
          visible: button.getClientRects().length > 0,
          enabled: !button.disabled
        }))
      )
    );

    expect(rowActions.length).toBeGreaterThan(0);

    for (const actions of rowActions) {
      expect(actions.length).toBeGreaterThan(0);
      expect(
        actions.every(action =>
          action.accessibleName.length > 0 &&
          action.visible &&
          action.enabled
        )
      ).toBe(true);
    }
  });

  test('ANN_ACTION_002 - View announcement details', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    const row = announcements.rows.first();

    await expect(row).toBeVisible();

    const buttons = row.getByRole('button');

    expect(await buttons.count()).toBeGreaterThan(0);

    await announcements.clickRowAction(row, 'view');

    await expect(authenticatedPage.getByRole('dialog')).toBeVisible();

    console.log(
      'After view action:',
      await authenticatedPage.locator('body').innerText()
    );
  });

  test('ANN_ACTION_003 - Inspect recipient action', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    const row = announcements.rows.first();

    await expect(row).toBeVisible();

    const buttons = row.getByRole('button');

    if (await buttons.count() >= 2) {
      await announcements.clickRowAction(row, 'recipients');

      console.log(
        'Recipient details:',
        await authenticatedPage.locator('body').innerText()
      );
    }
  });

  test('ANN_ACTION_004 - Inspect resend confirmation', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    const row = announcements.rows.first();

    await expect(row).toBeVisible();

    const buttons = row.getByRole('button');

    if (await buttons.count() >= 3) {
      await announcements.clickRowAction(row, 'resend');

      console.log(
        'Resend confirmation:',
        await authenticatedPage.locator('body').innerText()
      );
    }
  });

  test('ANN_ACTION_005 - Inspect delete confirmation', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    const row = announcements.rows.first();

    await expect(row).toBeVisible();

    const buttons = row.getByRole('button');

    if (await buttons.count() >= 4) {
      await announcements.clickRowAction(row, 'delete');

      console.log(
        'Delete confirmation:',
        await authenticatedPage.locator('body').innerText()
      );

      await authenticatedPage.screenshot({
        path: 'test-results/announcement-delete-confirmation.png',
        fullPage: true
      });
    }
  });

});
