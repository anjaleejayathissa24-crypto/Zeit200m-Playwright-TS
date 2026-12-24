
import { test, expect } from '../../src/fixtures/auth.fixture';
import { UserShiftsPage } from '../../src/pages/UserShiftsPage';
import { userShiftsData } from '../../test-data/user-shifts-data';

test.describe('User Shifts - Search and Filter Tests', () => {
  let shiftsPage: UserShiftsPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    shiftsPage = new UserShiftsPage(authenticatedPage);
    await shiftsPage.open();
  });

  test('US_SEARCH_001 - Search an existing shift name', async () => {
    await shiftsPage.search(userShiftsData.search.existing);

    await expect(shiftsPage.searchInput)
      .toHaveValue(userShiftsData.search.existing);
  });

  test('US_SEARCH_002 - Search a non-existing shift', async () => {
    await shiftsPage.search(userShiftsData.search.nonexistent);

    await expect(shiftsPage.searchInput)
      .toHaveValue(userShiftsData.search.nonexistent);
  });

  test('US_SEARCH_003 - Search using special characters', async () => {
    await shiftsPage.search(userShiftsData.search.specialCharacters);

    await expect(shiftsPage.searchInput)
      .toHaveValue(userShiftsData.search.specialCharacters);
  });

  test('US_SEARCH_004 - Search using long text', async () => {
    await shiftsPage.search(userShiftsData.search.longText);

    await expect(shiftsPage.searchInput)
      .toHaveValue(userShiftsData.search.longText);
  });

  test('US_SEARCH_005 - Clear search field', async () => {
    await shiftsPage.search('night');
    await shiftsPage.search('');

    await expect(shiftsPage.searchInput).toHaveValue('');
  });

  test('US_FILTER_001 - Select All filter', async () => {
    await shiftsPage.selectAllFilter();

    await expect(shiftsPage.allFilter).toBeVisible();
  });

  test('US_FILTER_002 - Select Active filter', async () => {
    await shiftsPage.selectActiveFilter();

    await expect(shiftsPage.activeFilter).toBeVisible();
  });

  test('US_FILTER_003 - Select Inactive filter', async () => {
    await shiftsPage.selectInactiveFilter();

    await expect(shiftsPage.inactiveFilter).toBeVisible();
  });

  test('US_FILTER_004 - Switch between status filters', async () => {
    await shiftsPage.selectActiveFilter();
    await shiftsPage.selectInactiveFilter();
    await shiftsPage.selectAllFilter();

    await expect(shiftsPage.searchInput).toBeVisible();
  });
});
