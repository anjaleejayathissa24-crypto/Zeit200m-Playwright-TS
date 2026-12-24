
import type { Page, Locator } from '@playwright/test';

export class BrandManagementPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly createButton: Locator;
  readonly searchInput: Locator;
  readonly table: Locator;
  readonly tableRows: Locator;
  readonly brandNameInput: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly dialog: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: /brand management|brands/i
    });

    this.createButton = page.getByRole('button', {
      name: /add brand|create brand|new brand/i
    });

    this.searchInput = page.getByPlaceholder(
      /search/i
    ).first();

    this.table = page.getByRole('table').first();

    this.tableRows = this.table.getByRole('row');

    this.dialog = page.getByRole('dialog');

    this.brandNameInput = this.dialog.getByRole('textbox').first();

    this.saveButton = this.dialog.getByRole('button', {
      name: /^add brand$/i
    });

    this.cancelButton = this.dialog.getByRole('button', {
      name: /^cancel$/i
    });
  }

  async open() {
    await this.page.goto(
      process.env.PROJECTS_ROUTE || process.env.BRAND_MANAGEMENT_ROUTE || '/brand'
    );

    await this.page.waitForLoadState('domcontentloaded');
    await this.heading.waitFor({ state: 'visible', timeout: 15_000 });
    await this.createButton.waitFor({ state: 'visible', timeout: 15_000 });
  }

  async clickCreate() {
    await this.createButton.click({ force: true });
  }

  async enterBrandName(name: string) {
    await this.brandNameInput.fill(name);
  }

  async saveBrand() {
    await this.saveButton.click();
  }

  async cancelCreate() {
    await this.cancelButton.click();
  }

  async searchBrand(name: string) {
    await this.searchInput.fill(name);
  }

  async getBrandNameValue() {
    return await this.brandNameInput.inputValue();
  }

  async isDialogVisible() {
    return await this.dialog.isVisible();
  }

  async getTableRowCount() {
    return await this.tableRows.count();
  }
}
