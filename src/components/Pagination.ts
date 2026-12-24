import type { Locator, Page } from '@playwright/test';

export class Pagination {
  readonly locator: Locator;

  constructor(readonly page: Page, locator?: Locator) {
    this.locator = locator ?? page.getByRole('navigation', { name: /pagination/i }).first();
  }

  nextButton(): Locator {
    return this.locator.getByRole('button', { name: /next/i });
  }

  previousButton(): Locator {
    return this.locator.getByRole('button', { name: /previous|prev/i });
  }

  async goToPage(pageNumber: number): Promise<void> {
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new RangeError('Page number must be a positive integer');
    }

    await this.locator.getByRole('button', { name: String(pageNumber), exact: true }).click();
  }

  next(): Promise<void> {
    return this.nextButton().click();
  }

  previous(): Promise<void> {
    return this.previousButton().click();
  }
}
