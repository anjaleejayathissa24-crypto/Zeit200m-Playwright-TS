
import type { Page, Locator } from '@playwright/test';

export class ManualWaybackPage {
  readonly page: Page;

  readonly heading: Locator;
  readonly urlInput: Locator;
  readonly submitButton: Locator;
  readonly clearButton: Locator;
  readonly resultSection: Locator;
  readonly loadingIndicator: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: /manual wayback checking|manual wayback|wayback/i
    }).first();

    this.urlInput = page.getByPlaceholder(
      'Search domains in all batches...'
    );

    this.submitButton = page.getByRole('button', {
      name: 'Add Batch',
      exact: true
    });

    this.clearButton = page.getByRole('button', {
      name: /clear|reset/i
    });

    this.resultSection = page.locator(
      '[class*="result"], [id*="result"]'
    );

    this.loadingIndicator = page.getByText(
      /loading|processing|checking/i
    );
  }

  async open() {
    await this.page.goto(
      process.env.MANUAL_WAYBACK_ROUTE || '/do-wayback'
    );

    await this.page.waitForLoadState('domcontentloaded');
    await this.heading.waitFor({ state: 'visible', timeout: 15_000 });
  }

  async enterUrl(url: string) {
    await this.urlInput.fill(url);
  }

  async submit() {
    await this.submitButton.click();
  }

  async clear() {
    await this.clearButton.click();
  }
}
