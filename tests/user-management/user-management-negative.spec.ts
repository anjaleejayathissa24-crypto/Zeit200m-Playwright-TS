
import { test, expect } from '../../src/fixtures/auth.fixture';
import { UserManagementPage } from '../../src/pages/UserManagementPage';

test.describe('User Management - Negative Tests', () => {

  test('UM_NEG_001 - Verify invalid email validation', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();
    await userPage.clickAddUser();

    const emailInput = authenticatedPage.getByLabel(/email/i).first();

    await expect(emailInput).toBeVisible();

    await emailInput.fill('invalid-email');

    const validationMessage = await emailInput.evaluate(
      (element: HTMLInputElement) => element.validationMessage
    );

    console.log('Email validation:', validationMessage);

    expect(validationMessage.length).toBeGreaterThan(0);
  });

  test('UM_NEG_002 - Verify required field validation', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();
    await userPage.clickAddUser();

    await expect(userPage.addUserDialog).toBeVisible();
    await expect(userPage.addUserDialog.getByText('User Group *')).toBeVisible();
    await expect(
      userPage.addUserDialog.getByRole('button', { name: 'Create', exact: true })
    ).toBeDisabled();
  });

  test('UM_NEG_003 - Verify invalid email cannot be submitted', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();
    await userPage.clickAddUser();

    const emailInput = userPage.addUserDialog.getByRole('textbox', {
      name: 'Email'
    });
    await emailInput.fill('wrong-email');

    const emailValidity = await emailInput.evaluate((element: HTMLInputElement) => ({
      valid: element.checkValidity(),
      message: element.validationMessage
    }));

    expect(emailValidity.valid).toBe(false);
    expect(emailValidity.message).not.toBe('');
  });

});
