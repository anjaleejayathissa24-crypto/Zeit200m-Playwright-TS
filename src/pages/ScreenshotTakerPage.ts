
import { expect, type Page, type Locator } from '@playwright/test';

export class ScreenshotTakerPage {
  readonly page: Page;

  readonly heading: Locator;
  readonly searchInput: Locator;

  readonly brandFilter: Locator;
  readonly recordTypeFilter: Locator;
  readonly statusFilter: Locator;

  readonly clearFiltersButton: Locator;
  readonly refreshButton: Locator;
  readonly systemStatusButton: Locator;
  readonly additionalInfoButton: Locator;
  readonly startScheduleButton: Locator;
  readonly viewHistoryButton: Locator;

  readonly captureButtons: Locator;
  readonly viewOriginalButtons: Locator;
  readonly viewOutputButtons: Locator;
  readonly removeButtons: Locator;

  readonly selectionControls: Locator;

  constructor(page: Page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: /screenshot taker/i
    });

    this.searchInput = page.getByPlaceholder(
      /search brand, domain, url/i
    );

    // Custom dropdown controls
    this.brandFilter = page
      .getByRole('button', { name: /brand|all brands/i })
      .filter({ hasText: /brand|all brands/i })
      .first();

    this.recordTypeFilter = page
      .getByRole('button', { name: /record type|all/i })
      .filter({ hasText: /record type|all/i })
      .first();

    this.statusFilter = page
      .getByRole('button', { name: /status|all statuses/i })
      .filter({ hasText: /status|all statuses/i })
      .first();

    // Clear filters
    this.clearFiltersButton = page.getByRole('button', {
      name: 'Clear filters',
      exact: true
    });

    this.refreshButton = page.getByRole('button', {
      name: /refresh/i
    });

    this.systemStatusButton = page.getByRole('button', {
      name: /system status/i
    });

    this.additionalInfoButton = page.getByRole('button', {
      name: /additional info.*history/i
    });

    this.startScheduleButton = page.getByRole('button', {
      name: /start schedule/i
    });

    this.viewHistoryButton = page.getByRole('button', {
      name: /view history/i
    });

    // Capture controls
    this.captureButtons = page.getByText('Capture Now', {
      exact: true
    });

    this.viewOriginalButtons = page.getByRole('button', {
      name: /view original/i
    });

    this.viewOutputButtons = page.getByRole('button', {
      name: /view output/i
    });

    this.removeButtons = page.getByRole('button', {
      name: /^remove$/i
    });

    // Native and ARIA checkbox controls
    this.selectionControls = page.locator(
      'input[type="checkbox"], [role="checkbox"]'
    );
  }

  async open() {
    const route =
      process.env.SCREENSHOT_TAKER_ROUTE || '/screenshot-taker';

    await this.page.emulateMedia({ reducedMotion: 'reduce' });
    await this.page.goto(route, { waitUntil: 'domcontentloaded' });
    await expect(this.heading).toBeVisible({ timeout: 15_000 });
    await expect(this.additionalInfoButton).toBeVisible({ timeout: 15_000 });
    await expect(this.startScheduleButton).toBeVisible({ timeout: 15_000 });
    await expect(this.page.getByText(/auto schedule/i).first())
      .toBeVisible({ timeout: 15_000 });
  }

  async search(value: string) {
    await this.searchInput.fill(value);
  }

  async clearSearch() {
    await this.searchInput.clear();
  }

  async refresh() {
    await this.refreshButton.click();
  }

  async captureWebsite(index = 0) {
    await this.captureButtons.nth(index).click();
  }

  async viewOriginal(index = 0) {
    await this.viewOriginalButtons.nth(index).click();
  }

  async viewOutput(index = 0) {
    await this.viewOutputButtons.nth(index).click();
  }

  async getCaptureButtonCount() {
    return this.captureButtons.count();
  }

  async getSelectionControlCount() {
    return this.selectionControls.count();
  }

  async getWebsiteCardCount() {
    return this.captureButtons.count();
  }
}
