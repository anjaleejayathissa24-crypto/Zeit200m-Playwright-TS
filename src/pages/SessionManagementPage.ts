import { expect, type Locator, type Page } from '@playwright/test';

export class SessionManagementPage {
  readonly page: Page;
  readonly sessionManagementContainer: Locator;
  readonly searchInput: Locator;
  readonly revokeButton: Locator;
  readonly sessionTable: Locator;
  readonly sessionRows: Locator;
  readonly rowActionButton: Locator;
  readonly tableToolbarButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sessionManagementContainer = page.getByRole('main');
    this.searchInput = page.getByPlaceholder('Search user by name or email...');
    this.revokeButton = page.getByRole('button', { name: 'Revoke All', exact: true });
    this.sessionTable = page.locator('[id$="-table"] table');
    this.sessionRows = this.sessionTable.locator('tbody tr');
    this.rowActionButton = this.sessionTable.getByRole('button', {
      name: /^Revoke the session on /i,
    });
    this.tableToolbarButton = page
      .locator('[id$="-table"]')
      .getByRole('button', { name: 'All', exact: true });
  }

  async open(): Promise<void> {
    await this.page.goto('/sessions');
    await expect(this.sessionManagementContainer).toBeVisible();
    await expect(this.searchInput).toBeVisible();
    await expect(this.sessionTable).toBeVisible();
    await expect(this.sessionRows.filter({ hasText: 'Current' }).first())
      .toBeVisible({ timeout: 15_000 });
  }
}
