
import { test, expect } from '../../src/fixtures/auth.fixture';
import { UserManagementPage } from '../../src/pages/UserManagementPage';

test.describe('User Management - Positive Tests', () => {

  test('UM_POS_001 - Verify User Management page loads', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    await userPage.verifyPageLoaded();

    console.log('URL:', authenticatedPage.url());
    console.log('TITLE:', await authenticatedPage.title());

    await expect(authenticatedPage.locator('body')).toBeVisible();
  });

  test('UM_POS_002 - Verify page heading', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    await expect(userPage.heading).toBeVisible();
  });

  test('UM_POS_003 - Verify users table is displayed', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    await expect(userPage.table).toBeVisible();

    console.log(
      'User rows:',
      await userPage.rows.count()
    );
  });

  test('UM_POS_004 - Inspect User Management page content', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    console.log(
      'PAGE CONTENT:',
      await userPage.getPageText()
    );

    console.log(
      'BUTTONS:',
      await authenticatedPage.getByRole('button').allTextContents()
    );

    console.log(
      'INPUTS:',
      await authenticatedPage.locator('input').evaluateAll(
        elements => elements.map(element => ({
          type: (element as HTMLInputElement).type,
          placeholder: (element as HTMLInputElement).placeholder,
          name: (element as HTMLInputElement).name
        }))
      )
    );
  });

});
