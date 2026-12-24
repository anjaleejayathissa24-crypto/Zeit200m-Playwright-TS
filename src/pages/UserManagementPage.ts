
import { expect, type Page, type Locator } from '@playwright/test';

export class UserManagementPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly table: Locator;
  readonly rows: Locator;
  readonly searchInput: Locator;
  readonly addUserButton: Locator;
  readonly addUserDialog: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: /user management|users/i
    }).first();

    this.table = page.locator('table').first();
    this.rows = page.locator('table tbody tr');

    this.searchInput = page.getByPlaceholder(
      /search users|search/i
    ).first();

    this.addUserButton = page.getByRole('button', {
      name: 'Add User',
      exact: true
    });
    this.addUserDialog = page.getByRole('dialog', { name: 'Add User' });
  }

  async open() {
    await this.page.goto('/users');
    await expect(this.heading).toBeVisible({ timeout: 15000 });
  }

  async verifyPageLoaded() {
    await expect(this.page).toHaveURL(/\/users/);
    await expect(this.page.locator('body')).toBeVisible();
  }

  async getPageText() {
    return await this.page.locator('body').innerText();
  }

  async searchUser(value: string) {
    await this.searchInput.fill(value);
  }

  async clickAddUser() {
    await this.addUserButton.click();
  }

  async fillUserDetails(name: string, email: string, password?: string) {
    const nameInput = this.page.getByLabel(
      /full name|user name|name/i
    ).first();

    const emailInput = this.page.getByLabel(
      /email/i
    ).first();

    await nameInput.fill(name);
    await emailInput.fill(email);

    const userGroupButton = this.addUserDialog.getByRole('button', {
      name: /^User Group/
    });
    await userGroupButton.click();

    const firstGroup = this.page.getByRole('option').first();
    await expect(firstGroup).toBeVisible();
    await firstGroup.click();

    if (password) {
      const passwordInput = this.page.locator('input[type="password"]').first();

      if (await passwordInput.count() > 0) {
        await passwordInput.fill(password);
      }
    }

    await this.addUserDialog.getByRole('button', {
      name: 'Copy password',
      exact: true
    }).click();
  }

  async saveUser() {
    const saveButton = this.page.getByRole('dialog').last().getByRole('button', {
      name: /^(create|save|save changes|update)( user)?$/i
    });
    await saveButton.click();
  }

  async getUserRow(email: string) {
    return this.page.locator('table tbody tr').filter({
      hasText: email
    });
  }

  async clickEditUser(email: string) {
    const row = await this.getUserRow(email);

    await row.getByRole('button', {
      name: /^Edit /i
    }).click();
  }

  async clickDeactivateUser(email: string) {
    const row = await this.getUserRow(email);

    await row.getByRole('button', {
      name: /^Deactivate /i
    }).click();
  }

  async confirmAction() {
    const confirmButton = this.page.getByRole('button', {
      name: /confirm|yes|delete|continue/i
    }).last();

    await confirmButton.click();
  }
}
