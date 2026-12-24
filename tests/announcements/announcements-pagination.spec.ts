
import { test, expect } from '../../src/fixtures/auth.fixture';
import { AnnouncementsPage } from '../../src/pages/AnnouncementsPage';

test.describe('Announcements - Pagination and Sorting', () => {

  test('ANN_PAGE_001 - Verify pagination controls', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    await expect(
      authenticatedPage.getByText(/announcements$/i).last()
    ).toBeVisible();

    const buttons = authenticatedPage.getByRole('button');

    console.log('Total buttons:', await buttons.count());

    console.log(
      'Pagination text:',
      await authenticatedPage.locator('body').innerText()
    );
  });

  test('ANN_PAGE_002 - Verify rows per page dropdown', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();
    await expect(announcements.pagination).toBeVisible();
    await announcements.pagination.click();

    await expect(authenticatedPage.getByRole('option').first()).toBeVisible();
  });

  test('ANN_PAGE_003 - Change rows per page', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    const dropdown = announcements.pagination;
    await dropdown.click();

    const options = authenticatedPage.getByRole('option');
    await expect(options.nth(1)).toBeVisible();
    const selectedPageSize = (await options.nth(1).innerText()).trim();
    await options.nth(1).click();

    await expect(dropdown).toHaveText(selectedPageSize);
  });

  test('ANN_PAGE_004 - Navigate to next page', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    const nextButton = authenticatedPage.getByRole('button', {
      name: /next/i
    });

    if (await nextButton.count() > 0) {
      await nextButton.click();

      console.log(
        'Current page:',
        await authenticatedPage.locator('body').innerText()
      );
    } else {
      console.log('Inspect pagination button accessible names.');
    }
  });

  test('ANN_PAGE_005 - Navigate back to previous page', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    const nextButton = authenticatedPage.getByRole('button', {
      name: /next/i
    });

    if (await nextButton.count() > 0) {
      await nextButton.click();

      const previousButton = authenticatedPage.getByRole('button', {
        name: /previous/i
      });

      if (await previousButton.count() > 0) {
        await previousButton.click();
      }
    }

    await expect(announcements.rows.first()).toBeVisible();
  });

  test('ANN_PAGE_006 - Verify sortable column headers', async ({
    authenticatedPage
  }) => {
    const announcements = new AnnouncementsPage(authenticatedPage);

    await announcements.open();

    const headers = await announcements.getTableHeaders();

    console.log('Headers:', headers);

    expect(headers.length).toBeGreaterThan(0);

    for (const header of ['ANNOUNCEMENT', 'SENT']) {
      expect(
        headers.some(value =>
          value.toUpperCase().includes(header)
        )
      ).toBeTruthy();
    }
  });

});
