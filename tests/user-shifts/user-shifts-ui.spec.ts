
import { test, expect } from '../../src/fixtures/auth.fixture';
import { UserShiftsPage } from '../../src/pages/UserShiftsPage';
import { userShiftsData } from '../../test-data/user-shifts-data';

test.describe('User Shifts - UI Tests', () => {
  let shiftsPage: UserShiftsPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    shiftsPage = new UserShiftsPage(authenticatedPage);
    await shiftsPage.open();
  });

  test('US_UI_001 - Verify User Shifts page URL', async ({
    authenticatedPage
  }) => {
    await expect(authenticatedPage).toHaveURL(/\/shifts/);
  });

  test('US_UI_002 - Verify User Shifts heading', async () => {
    await expect(
      shiftsPage.page.getByText('User Shifts', { exact: true })
    ).toBeVisible();
  });

  test('US_UI_003 - Verify dashboard summary cards', async () => {
    const bodyText = (await shiftsPage.getPageText()).toLowerCase();

    for (const label of userShiftsData.dashboardLabels) {
      expect(bodyText).toContain(label.toLowerCase());
    }
  });

  test('US_UI_004 - Verify roster distribution section', async () => {
    await expect(
      shiftsPage.page.getByText('Roster distribution', { exact: true })
    ).toBeVisible();
  });

  test('US_UI_005 - Verify Create Shift button', async () => {
    await expect(shiftsPage.createShiftButton).toBeVisible();
    await expect(shiftsPage.createShiftButton).toBeEnabled();
  });

  test('US_UI_006 - Verify Shifts and Roster tabs', async () => {
    await expect(shiftsPage.shiftsTab).toBeVisible();
    await expect(shiftsPage.rosterTab).toBeVisible();
  });

  test('US_UI_007 - Verify search input', async () => {
    await expect(shiftsPage.searchInput).toBeVisible();
    await expect(shiftsPage.searchInput).toBeEnabled();
  });

  test('US_UI_008 - Verify All, Active and Inactive filters', async () => {
    await expect(shiftsPage.allFilter).toBeVisible();
    await expect(shiftsPage.activeFilter).toBeVisible();
    await expect(shiftsPage.inactiveFilter).toBeVisible();
  });

  test('US_UI_009 - Verify shift table headers', async () => {
    const headers = await shiftsPage.getTableHeaders();

    console.log('TABLE HEADERS:', headers);

    for (const expectedHeader of userShiftsData.tableHeaders) {
      expect(
        headers.some(header =>
          header.toLowerCase().includes(expectedHeader.toLowerCase())
        )
      ).toBeTruthy();
    }
  });

  test('US_UI_010 - Verify page has no application error', async () => {
    const bodyText = await shiftsPage.getPageText();

    expect(bodyText).not.toMatch(
      /internal server error|application error|something went wrong/i
    );
  });
});
