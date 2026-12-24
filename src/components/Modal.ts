import type { Locator, Page } from '@playwright/test';

export class Modal {
  readonly locator: Locator;

  constructor(readonly page: Page, locator?: Locator) {
    this.locator = locator ?? page.getByRole('dialog').last();
  }

  title(): Locator {
    return this.locator.getByRole('heading').first();
  }

  closeButton(): Locator {
    return this.locator.getByRole('button', { name: /close|cancel/i });
  }

  close(): Promise<void> {
    return this.closeButton().click();
  }

  confirm(buttonName: string | RegExp = /confirm|save|submit|yes/i): Promise<void> {
    return this.locator.getByRole('button', { name: buttonName }).click();
  }
}
