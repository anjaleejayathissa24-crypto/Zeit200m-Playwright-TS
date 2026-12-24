import { expect, type Locator, type Page } from '@playwright/test';

export class ActivityLogsPage {
  readonly page: Page;
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly searchInput: Locator;
  readonly refreshButton: Locator;
  readonly downloadArchiveButton: Locator;
  readonly actionFilterButton: Locator;
  readonly clearFiltersButton: Locator;
  readonly dateFilterButton: Locator;
  readonly clearSearchButton: Locator;
  readonly viewDetailsButtons: Locator;
  readonly detailsDialog: Locator;

  constructor(page: Page) {
    this.page = page;
    this.table = page.getByRole('table').first();
    this.tableHeaders = this.table.locator('thead th');
    this.tableRows = this.table.locator('tbody tr');
    this.searchInput = page
      .getByPlaceholder('Search activity logs...')
      .filter({ visible: true })
      .first();
    this.refreshButton = page.getByRole('button', { name: 'Refresh', exact: true });
    this.downloadArchiveButton = page.getByRole('button', {
      name: 'Download Archive',
      exact: true,
    });
    this.actionFilterButton = page.locator('#filter-action');
    this.clearFiltersButton = page.getByRole('button', {
      name: 'Clear filters',
      exact: true,
    }).filter({ visible: true }).first();
    this.dateFilterButton = page
      .locator('main button')
      .filter({ hasText: /^[A-Z][a-z]{2} \d{1,2}, \d{4}$/ })
      .filter({ visible: true })
      .first();
    this.clearSearchButton = page.getByRole('button', {
      name: 'Clear search',
      exact: true,
    }).filter({ visible: true }).first();
    this.viewDetailsButtons = page
      .getByRole('button', { name: 'View details', exact: true })
      .filter({ visible: true });
    this.detailsDialog = page.getByRole('dialog', {
      name: 'Activity Log Details',
    });
  }

  async open(): Promise<void> {
    await this.page.goto('/activity-logs');
    await expect(this.page.getByRole('heading', { name: 'Activity Logs' }))
      .toBeVisible({ timeout: 30_000 });
    await this.verifyAccess();
    await expect(this.searchInput).toBeVisible({ timeout: 30_000 });
    await expect(this.tableHeaders).toHaveText(
      [
        '',
        /^Date & Time$/i,
        /^User \/ Performed By$/i,
        /^Action$/i,
        /^Activity \/ Description$/i,
        /^Resource \/ Module$/i,
        /^Actions$/i,
      ],
      { timeout: 30_000 },
    );
    await expect(this.tableRows.first()).toBeVisible();
  }

  async verifyAccess(): Promise<void> {
    await expect(this.page).toHaveURL(/\/activity-logs(?:[/?#]|$)/i);
    await expect(this.page.getByRole('button', { name: 'Logout' })).toBeVisible();
  }
}