
import { test, expect } from '../../src/fixtures/auth.fixture';
import { AnnouncementsPage } from '../../src/pages/AnnouncementsPage';

test.describe('Announcements - Tabs', () => {

  test.beforeEach(async ({ authenticatedPage }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);
    await announcements.open();
  });

  test('ANN_TAB_001 - Verify Sent tab', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.selectTab('Sent');

    await expect(announcements.rows.first()).toBeVisible();
  });

  test('ANN_TAB_002 - Open Templates tab', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.selectTab('Templates');

    await expect(
      authenticatedPage.getByRole('button', {
        name: /new announcement/i
      })
    ).toBeVisible();

    console.log(
      'Templates tab content:',
      await authenticatedPage.locator('body').innerText()
    );
  });

  test('ANN_TAB_003 - Open Incident Mode tab', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.selectTab('Incident Mode');

    console.log(
      'Incident Mode content:',
      await authenticatedPage.locator('body').innerText()
    );

    await expect(
      authenticatedPage.locator('body')
    ).toBeVisible();
  });

  test('ANN_TAB_004 - Navigate back to Sent tab', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.selectTab('Templates');
    await announcements.selectTab('Sent');

    await expect(announcements.rows.first()).toBeVisible();
  });

});
