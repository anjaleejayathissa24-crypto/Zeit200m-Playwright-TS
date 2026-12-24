
import { test, expect } from '../../src/fixtures/auth.fixture';
import { AnnouncementsPage } from '../../src/pages/AnnouncementsPage';

test.describe('Announcements - Search', () => {

  test('ANN_SEARCH_001 - Verify search field', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    await expect(announcements.searchInput).toBeVisible();
    await expect(announcements.searchInput).toBeEnabled();
  });

  test('ANN_SEARCH_002 - Search existing announcement title', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    await announcements.search('come here');

    await expect(
      announcements.getAnnouncementRow('come here')
    ).toBeVisible();
  });

  test('ANN_SEARCH_003 - Search existing announcement message', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    await announcements.search('dfwef');

    await expect(
      announcements.getAnnouncementRow('come here')
    ).toBeVisible();
  });

  test('ANN_SEARCH_004 - Search non-existing announcement', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    await announcements.search('QA_NOT_EXIST_987654');

    await expect(
      authenticatedPage.getByRole('heading', {
        name: 'No matching announcements'
      })
    ).toBeVisible();
  });

  test('ANN_SEARCH_005 - Clear search', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    await announcements.search('come here');
    await announcements.clearSearch();

    await expect(announcements.searchInput).toHaveValue('');
    await expect(announcements.rows.first()).toBeVisible();
  });

  test('ANN_SEARCH_006 - Search with special characters', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    await announcements.search('@#$%^&*');

    console.log(
      'Search results:',
      await announcements.getRowCount()
    );

    await expect(announcements.searchInput).toHaveValue('@#$%^&*');
  });

});
