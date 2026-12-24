
import { test, expect } from '../../src/fixtures/auth.fixture';
import { UserManagementPage } from '../../src/pages/UserManagementPage';

test.describe('User Management - Search and Filter', () => {

  test('UM_SEARCH_001 - Verify search field', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    await expect(userPage.searchInput).toBeVisible();
  });

  test('UM_SEARCH_002 - Search using an existing user keyword', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    await expect(userPage.searchInput).toBeVisible();

    const initialRows = await userPage.rows.count();

    if (initialRows === 0) {
      test.skip(true, 'No user rows available for search testing');
    }

    const firstRowText = await userPage.rows.first().innerText();

    const keyword = firstRowText.trim().split(/\s+/)[0];

    await userPage.searchUser(keyword);

    await authenticatedPage.waitForTimeout(500);

    console.log('Search keyword:', keyword);
    console.log('Filtered rows:', await userPage.rows.count());
  });

  test('UM_SEARCH_003 - Search using a non-existing user', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    await userPage.searchUser(
      'nonexisting_user_987654'
    );

    await expect(
      authenticatedPage.getByRole('heading', { name: 'No matching users' })
    ).toBeVisible();
  });

  test('UM_SEARCH_004 - Clear search field', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    await userPage.searchUser('test');

    await userPage.searchInput.clear();

    await expect(userPage.searchInput).toHaveValue('');
  });

});
