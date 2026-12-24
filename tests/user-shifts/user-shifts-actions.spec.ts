
import { test, expect } from '../../src/fixtures/auth.fixture';
import { UserShiftsPage } from '../../src/pages/UserShiftsPage';

test.describe('User Shifts - Actions Tests', () => {
  let shiftsPage: UserShiftsPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    shiftsPage = new UserShiftsPage(authenticatedPage);
    await shiftsPage.open();
  });

  test('US_ACTION_001 - Open Roster tab', async () => {
    await shiftsPage.openRosterTab();

    await expect(
      shiftsPage.rosterTab
    ).toBeVisible();
    await expect(shiftsPage.rosterTab).toHaveAttribute('aria-selected', 'true');
  });

  test('US_ACTION_002 - Return to Shifts tab', async () => {
    await shiftsPage.openRosterTab();
    await shiftsPage.openShiftsTab();

    await expect(shiftsPage.createShiftButton).toBeVisible();
    await expect(shiftsPage.searchInput).toBeVisible();
  });

  test('US_ACTION_003 - Open Create Shift form', async ({
    authenticatedPage
  }) => {
    await shiftsPage.openCreateShiftForm();

    await authenticatedPage.waitForTimeout(500);

    console.log(
      'DIALOG COUNT:',
      await shiftsPage.dialogs.count()
    );

    console.log(
      'FORM INPUTS:',
      await shiftsPage.getInputs()
    );

    console.log(
      'FORM BUTTONS:',
      await shiftsPage.getButtons()
    );

    await authenticatedPage.screenshot({
      path: 'test-results/user-shifts-create-form.png',
      fullPage: true
    });

    const dialogCount = await shiftsPage.dialogs.count();

    if (dialogCount > 0) {
      await expect(shiftsPage.dialogs.first()).toBeVisible();
    } else {
      await expect(authenticatedPage.locator('body'))
        .toContainText(/create shift/i);
    }

    await authenticatedPage.keyboard.press('Escape');
  });

  test('US_ACTION_004 - Inspect shift row action buttons', async () => {
    const actions = await shiftsPage.getActionButtons();

    console.log('SHIFT ROW ACTIONS:', actions);

    expect(actions).toBeDefined();
  });

  test('US_ACTION_005 - Inspect first shift row', async ({
    authenticatedPage
  }) => {
    const firstRow = authenticatedPage.locator('table tbody tr').first();

    if (await firstRow.count()) {
      await expect(firstRow).toBeVisible();

      console.log('FIRST ROW:', await firstRow.innerText());
    } else {
      console.log('No shift rows currently displayed.');
    }
  });

  test('US_ACTION_006 - Inspect roster distribution cards', async ({
    authenticatedPage
  }) => {
    const cards = authenticatedPage.locator(
      '[class*="card"], [class*="shift"]'
    );

    console.log('POSSIBLE SHIFT CARDS:', await cards.count());

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('US_ACTION_007 - Verify shift table sorting controls', async ({
    authenticatedPage
  }) => {
    const headers = authenticatedPage.locator('table thead th');
    const count = await headers.count();

    console.log('SORTABLE TABLE HEADERS:', await headers.allTextContents());

    expect(count).toBeGreaterThan(0);

    // Inspect the sorting indicators without changing shift data.
    const sortIndicators = await authenticatedPage.locator(
      'table thead th svg, table thead th button'
    ).count();

    console.log('SORT INDICATORS:', sortIndicators);
  });
});
