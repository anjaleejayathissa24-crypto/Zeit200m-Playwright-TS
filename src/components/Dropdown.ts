import type { Locator, Page } from '@playwright/test';

export class Dropdown {
  readonly locator: Locator;

  constructor(readonly page: Page, locator?: Locator) {
    this.locator = locator ?? page.getByRole('combobox').first();
  }

  async selectOption(value: string): Promise<void> {
    await this.locator.selectOption(value);
  }

  async selectText(optionName: string | RegExp): Promise<void> {
    await this.locator.click();
    await this.page.getByRole('option', { name: optionName }).click();
  }
}
