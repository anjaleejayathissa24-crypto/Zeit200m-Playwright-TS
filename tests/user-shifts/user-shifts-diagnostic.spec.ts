
import { test, expect } from '../../src/fixtures/auth.fixture';
import { UserShiftsPage } from '../../src/pages/UserShiftsPage';

test('US_DIAG_001 - Inspect User Shifts page', async ({
  authenticatedPage
}) => {
  const shiftsPage = new UserShiftsPage(authenticatedPage);

  await shiftsPage.open();
  await authenticatedPage.waitForTimeout(2000);

  console.log('CURRENT URL:', authenticatedPage.url());
  console.log('PAGE TITLE:', await authenticatedPage.title());

  console.log('HEADINGS:', await shiftsPage.getHeadings());
  console.log('BUTTONS:', await shiftsPage.getButtons());
  console.log('INPUTS:', await shiftsPage.getInputs());

  console.log('TABLE HEADERS:', await shiftsPage.getTableHeaders());
  console.log('TABLE ROWS:', await shiftsPage.getTableRowCount());

  console.log('ACTION BUTTONS:', await shiftsPage.getActionButtons());

  console.log(
    'TABS:',
    await authenticatedPage.getByRole('tab').allTextContents()
  );

  console.log(
    'DIALOG COUNT:',
    await shiftsPage.dialogs.count()
  );

  console.log('PAGE TEXT:', await shiftsPage.getPageText());

  await shiftsPage.takeScreenshot(
    'test-results/user-shifts-diagnostic.png'
  );

  await expect(shiftsPage.createShiftButton).toBeVisible();
  await expect(shiftsPage.searchInput).toBeVisible();
});
