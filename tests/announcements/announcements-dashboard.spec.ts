
import { test, expect } from '../../src/fixtures/auth.fixture';
import { AnnouncementsPage } from '../../src/pages/AnnouncementsPage';

test.describe('Announcements - Dashboard', () => {

  test('ANN_DASH_001 - Verify announcements page loads', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();
    await announcements.verifyPage();
  });

  test('ANN_DASH_002 - Verify dashboard cards', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    for (const label of [
      /^Sent\b/i,
      /^Read rate\b/i,
      /^Templates\b/i,
      /^Incident Mode\b/i
    ]) {
      await expect(
        authenticatedPage.getByRole('main').getByRole('button', { name: label }).first()
      ).toBeVisible();
    }
  });

  test('ANN_DASH_003 - Verify sent announcement count', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    const sentCard = authenticatedPage.getByRole('main').getByRole('button', {
      name: /^Sent\b/i
    }).first();

    await expect(sentCard).toBeVisible();
    await expect(sentCard).toHaveAccessibleName(/^Sent\s+\d+\b/i);
  });

  test('ANN_DASH_004 - Verify read rate card', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    await expect(
      authenticatedPage.getByRole('main').getByRole('button', { name: /^Read rate\b/i }).first()
    ).toBeVisible();

    await expect(
      authenticatedPage.getByRole('main').getByRole('button', { name: /^Read rate\b/i }).first()
    ).toContainText(/deliveries read/i);
  });

  test('ANN_DASH_005 - Verify templates count', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    await expect(
      authenticatedPage.getByRole('main').getByRole('button', { name: /^Templates\b/i }).first()
    ).toBeVisible();
  });

  test('ANN_DASH_006 - Verify incident mode status', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    await expect(
      authenticatedPage.getByRole('main').getByRole('button', { name: /^Incident Mode\b/i }).first()
    ).toBeVisible();

    await expect(
      authenticatedPage.getByRole('main').getByRole('button', { name: /^Incident Mode\b/i }).first()
    ).toContainText('OFF');
  });

  test('ANN_DASH_007 - Verify New Announcement button', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    await expect(
      announcements.newAnnouncementButton
    ).toBeVisible();

    await expect(
      announcements.newAnnouncementButton
    ).toBeEnabled();
  });

});
