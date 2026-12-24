
import type { Page, Locator } from '@playwright/test';

export class MoneySiteCheckerPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly domainInput: Locator;
  readonly checkButton: Locator;
  readonly clearButton: Locator;
  readonly resultsTable: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: /domain verification overview|money site checker/i
    });

    this.domainInput = page.getByRole('textbox', {
      name: /search/i
    }).first();

    this.checkButton = page.getByRole('button', {
      name: /add domain|check/i
    }).first();

    this.clearButton = page.getByRole('button', {
      name: /clear filters|clear|reset/i
    }).first();

    this.resultsTable = page.getByRole('table').first();

    this.errorMessage = page.getByRole('alert');
  }

  async open() {
    await this.page.goto(
      process.env.MONEY_SITE_CHECKER_ROUTE || '/nawala'
    );

    await this.page.waitForLoadState('domcontentloaded');
    await this.heading.waitFor({ state: 'visible', timeout: 15_000 });
  }

  async enterDomain(domain: string) {
    await this.domainInput.fill(domain);
  }

  async clickCheck() {
    await this.checkButton.click();
  }

  async clickClear() {
    await this.clearButton.click();
  }

  async getDomainValue() {
    return await this.domainInput.inputValue();
  }

  async isResultsVisible() {
    return await this.resultsTable.isVisible();
  }

  async isErrorVisible() {
    return await this.errorMessage.isVisible();
  }
}
