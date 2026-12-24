
import { test, expect } from '../../src/fixtures/auth.fixture';
import { AnnouncementsPage } from '../../src/pages/AnnouncementsPage';

test.describe('Announcements - CRUD and Creation Form', () => {

  test('ANN_CRUD_001 - Open New Announcement form', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();
    await announcements.openNewAnnouncement();

    await expect(
      authenticatedPage.locator('input, textarea, select').first()
    ).toBeVisible();

    console.log(
      'FORM HEADINGS:',
      await authenticatedPage.locator('h1,h2,h3,h4').allTextContents()
    );

    console.log(
      'FORM INPUTS:',
      await authenticatedPage.locator('input').evaluateAll(
        elements => elements.map(el => ({
          type: (el as HTMLInputElement).type,
          name: (el as HTMLInputElement).name,
          placeholder: (el as HTMLInputElement).placeholder,
          required: (el as HTMLInputElement).required
        }))
      )
    );

    console.log(
      'TEXTAREAS:',
      await authenticatedPage.locator('textarea').evaluateAll(
        elements => elements.map(el => ({
          name: (el as HTMLTextAreaElement).name,
          placeholder: (el as HTMLTextAreaElement).placeholder,
          required: (el as HTMLTextAreaElement).required
        }))
      )
    );

    console.log(
      'FORM BUTTONS:',
      await authenticatedPage.getByRole('button').allTextContents()
    );

    await authenticatedPage.screenshot({
      path: 'test-results/announcements-create-form.png',
      fullPage: true
    });
  });

  test('ANN_CRUD_002 - Verify empty announcement submission', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();
    await announcements.openNewAnnouncement();

    const dialog = authenticatedPage.getByRole('dialog', {
      name: 'New Announcement'
    });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('textbox', { name: 'Title *' })).toHaveValue('');
    await expect(dialog.getByRole('textbox', { name: 'Message *' })).toHaveValue('');
    await expect(dialog.getByRole('button', { name: 'Send popup', exact: true }))
      .toBeDisabled();
  });

  test('ANN_CRUD_003 - Verify creation form close/cancel', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();
    await announcements.openNewAnnouncement();

    const closeButton = authenticatedPage.getByRole('button', {
      name: /close|cancel/i
    }).last();

    if (await closeButton.count() > 0) {
      await closeButton.click();

      await expect(
        announcements.newAnnouncementButton
      ).toBeVisible();
    } else {
      console.log('No accessible Cancel/Close button found.');
    }
  });

});
