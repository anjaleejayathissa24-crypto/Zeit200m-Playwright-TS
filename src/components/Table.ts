import type { Locator, Page } from '@playwright/test';

export class Table {
  readonly locator: Locator;

  constructor(readonly page: Page, locator?: Locator) {
    this.locator = locator ?? page.getByRole('table').first();
  }

  rows(): Locator {
    return this.locator.getByRole('row');
  }

  rowCount(): Promise<number> {
    return this.rows().count();
  }

  rowContaining(text: string | RegExp): Locator {
    return this.rows().filter({ hasText: text }).first();
  }

  async cellText(row: Locator, columnIndex: number): Promise<string> {
    return (await row.getByRole('cell').nth(columnIndex).innerText()).trim();
  }

  async allRowsText(): Promise<string[]> {
    return this.rows().allInnerTexts();
  }

  async clickRowAction(rowText: string | RegExp, actionName: string | RegExp): Promise<void> {
    await this.rowContaining(rowText).getByRole('button', { name: actionName }).click();
  }
}
