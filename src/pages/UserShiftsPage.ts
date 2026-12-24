
import { expect, type Page, type Locator } from '@playwright/test';

export class UserShiftsPage {
  readonly page: Page;

  readonly createShiftButton: Locator;
  readonly shiftsTab: Locator;
  readonly rosterTab: Locator;
  readonly searchInput: Locator;
  readonly allFilter: Locator;
  readonly activeFilter: Locator;
  readonly inactiveFilter: Locator;
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly dialogs: Locator;

  constructor(page: Page) {
    this.page = page;

    this.createShiftButton = page.getByRole('button', {
      name: /^create shift$/i
    });

    this.shiftsTab = page.getByRole('tab', { name: /^shifts\b/i });
    this.rosterTab = page.getByRole('tab', { name: /^roster\b/i });

    this.searchInput = page.getByPlaceholder(
      /search shifts by name, time, or notes/i
    );

    this.allFilter = page.getByRole('radio', { name: /^all\b/i });
    this.activeFilter = page.getByRole('radio', { name: /^active\b/i });
    this.inactiveFilter = page.getByRole('radio', { name: /^inactive\b/i });

    this.table = page.locator('table').first();
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
    this.dialogs = page.getByRole('dialog');
  }

  async open() {
    await this.page.goto('/shifts');
    await this.page.waitForLoadState('domcontentloaded');
    await expect(this.createShiftButton).toBeVisible();
  }

  async getPageText() {
    return this.page.locator('body').innerText();
  }

  async getHeadings() {
    return this.page.locator('h1,h2,h3,h4').allTextContents();
  }

  async getButtons() {
    return this.page.locator('button').evaluateAll(buttons =>
      buttons.map(button => ({
        text: (button as HTMLElement).innerText.trim(),
        ariaLabel: button.getAttribute('aria-label'),
        title: button.getAttribute('title'),
        disabled: (button as HTMLButtonElement).disabled
      }))
    );
  }

  async getInputs() {
    return this.page.locator(
      'input:not([type="hidden"]), textarea, select'
    ).evaluateAll(elements =>
      elements.map(element => {
        const field = element as HTMLInputElement;

        return {
          tag: element.tagName,
          type: field.type,
          name: field.name,
          placeholder: field.placeholder,
          value: field.value,
          required: field.required,
          maxLength: field.maxLength
        };
      })
    );
  }

  async getTableHeaders() {
    return this.tableHeaders.allTextContents();
  }

  async getTableRowCount() {
    return this.tableRows.count();
  }

  async getShiftCards() {
    return this.page.locator('body').getByText(
      /night|0day|shift1|shift4|shift new|test shift/i
    ).allTextContents();
  }

  async search(value: string) {
    await this.searchInput.fill(value);
  }

  async selectAllFilter() {
    await this.allFilter.click();
  }

  async selectActiveFilter() {
    await this.activeFilter.click();
  }

  async selectInactiveFilter() {
    await this.inactiveFilter.click();
  }

  async openRosterTab() {
    await this.rosterTab.click();
  }

  async openShiftsTab() {
    await this.shiftsTab.click();
  }

  async openCreateShiftForm() {
    await this.createShiftButton.click();
  }

  async getActionButtons() {
    return this.page.locator(
      'table tbody button, table tbody [role="button"]'
    ).evaluateAll(elements =>
      elements.map(element => ({
        text: element.textContent?.trim(),
        ariaLabel: element.getAttribute('aria-label'),
        title: element.getAttribute('title'),
        disabled: (element as HTMLButtonElement).disabled
      }))
    );
  }

  async takeScreenshot(path: string) {
    await this.page.screenshot({
      path,
      fullPage: true
    });
  }
}
