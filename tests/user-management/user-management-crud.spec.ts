
import { test, expect } from '../../src/fixtures/auth.fixture';
import { UserManagementPage } from '../../src/pages/UserManagementPage';

test.describe('User Management - CRUD Tests', () => {

  test('UM_CRUD_001 - Create a new user', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    const email = `qa.user.${Date.now()}@example.com`;

    await userPage.open();
    await userPage.clickAddUser();
    await authenticatedPage.context().grantPermissions([
      'clipboard-read',
      'clipboard-write'
    ]);

    await userPage.fillUserDetails(
      'QA Automation User',
      email,
      'Test@12345'
    );

    await userPage.saveUser();

    const row = await userPage.getUserRow(email);
    await expect(row).toBeVisible({ timeout: 10000 });

    console.log('Created user:', email);
  });

  test('UM_CRUD_002 - Edit an existing test user', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    const email = `qa.user.${Date.now()}@example.com`;

    await userPage.open();
    await userPage.clickAddUser();
    await authenticatedPage.context().grantPermissions([
      'clipboard-read',
      'clipboard-write'
    ]);

    await userPage.fillUserDetails(
      'QA Edit User',
      email,
      'Test@12345'
    );

    await userPage.saveUser();

    const row = await userPage.getUserRow(email);

    await expect(row).toBeVisible({ timeout: 10000 });

    await userPage.clickEditUser(email);

    const nameInput = authenticatedPage.getByLabel(
      /full name|user name|name/i
    ).first();

    await nameInput.fill('QA Updated User');

    await userPage.saveUser();

    await expect(row).toContainText('QA Updated User', { timeout: 10000 });

    console.log('Updated user:', email);
  });

  test('UM_CRUD_003 - Deactivate a test user', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    const email = `qa.delete.${Date.now()}@example.com`;

    await userPage.open();
    await userPage.clickAddUser();
    await authenticatedPage.context().grantPermissions([
      'clipboard-read',
      'clipboard-write'
    ]);

    await userPage.fillUserDetails(
      'QA Delete User',
      email,
      'Test@12345'
    );

    await userPage.saveUser();

    const row = await userPage.getUserRow(email);
    await expect(row).toBeVisible({ timeout: 10000 });

    await userPage.clickDeactivateUser(email);
    const confirmationDialog = authenticatedPage.getByRole('dialog', {
      name: 'Deactivate User'
    });
    await expect(confirmationDialog).toBeVisible();
    await confirmationDialog.getByRole('button', {
      name: 'Deactivate',
      exact: true
    }).click();

    await expect(row).toContainText(/inactive|deactivated/i, { timeout: 10000 });

    console.log('Deactivated test user:', email);
  });

});
