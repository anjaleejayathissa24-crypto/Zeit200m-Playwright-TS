
import { expect, type Page, type Locator } from '@playwright/test';

export class DatabaseBackupPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly buttons: Locator;
  readonly inputs: Locator;
  readonly tables: Locator;
  readonly rows: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: /database backup/i
    }).first();

    this.buttons = page.getByRole('button');
    this.inputs = page.locator('input');
    this.tables = page.locator('table');
    this.rows = page.locator('table tbody tr');
  }

  async open() {
    await this.page.goto('/database-backups');
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.heading).toBeVisible();
  }

  async verifyPageLoaded() {
    await expect(this.page).toHaveURL(/\/database-backups/);
    await expect(this.page.locator('body')).toBeVisible();
  }

  async getPageContent() {
    return await this.page.locator('body').innerText();
  }

  async getButtonNames() {
    return await this.buttons.allTextContents();
  }

  async getTableHeaders() {
    return await this.page.locator('table thead th').allTextContents();
  }

  async findButton(pattern: RegExp): Promise<Locator> {
    const button = this.page.getByRole('button', {
      name: pattern
    }).first();

    await expect(button).toBeVisible();
    return button;
  }

  async createBackup() {
    const button = await this.findButton(
      /create backup|backup now|new backup|start backup/i
    );

    await button.click();
  }

  async searchBackup(value: string) {
    const search = this.page.getByPlaceholder(/search/i).first();

    await search.fill(value);
  }

  async clearSearch() {
    const search = this.page.getByPlaceholder(/search/i).first();

    await search.clear();
  }

  async getBackupRow(identifier: string) {
    return this.rows.filter({ hasText: identifier }).first();
  }

  async getRowAction(
    identifier: string,
    action: RegExp
  ): Promise<Locator> {
    const row = await this.getBackupRow(identifier);

    const button = row.getByRole('button', {
      name: action
    }).first();

    await expect(button).toBeVisible();

    return button;
  }
}
