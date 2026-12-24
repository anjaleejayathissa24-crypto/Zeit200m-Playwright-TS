import type { Locator, Page } from '@playwright/test';

export class SearchBar {
  readonly locator: Locator;

  constructor(readonly page: Page, locator?: Locator) {
    this.locator = locator ?? page.getByRole('searchbox').first();
  }

  async search(query: string): Promise<void> {
    await this.locator.fill(query);
    await this.locator.press('Enter');
  }

  clear(): Promise<void> {
    return this.locator.clear();
  }
}
