
import { test, expect } from '../../src/fixtures/auth.fixture';
import { AnnouncementsPage } from '../../src/pages/AnnouncementsPage';

test.describe('Announcements - Incident Mode', () => {

  test('ANN_INC_001 - Open Incident Mode tab', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();
    await announcements.selectTab('Incident Mode');

    await expect(
      authenticatedPage.locator('body')
    ).toBeVisible();

    console.log(
      await authenticatedPage.locator('body').innerText()
    );
  });

  test('ANN_INC_002 - Inspect incident mode controls', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();
    await announcements.selectTab('Incident Mode');

    console.log(
      'Buttons:',
      await authenticatedPage.getByRole('button').allTextContents()
    );

    console.log(
      'Checkboxes:',
      await authenticatedPage.locator('input[type="checkbox"]').count()
    );

    console.log(
      'Switches:',
      await authenticatedPage.locator('[role="switch"]').count()
    );

    console.log(
      'Inputs:',
      await authenticatedPage.locator('input').count()
    );
  });

  test('ANN_INC_003 - Verify current incident status', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    console.log(
      'Current status:',
      await authenticatedPage.locator('body').innerText()
    );

    await announcements.selectTab('Incident Mode');

    await expect(
      authenticatedPage.locator('body')
    ).toBeVisible();
  });

});
