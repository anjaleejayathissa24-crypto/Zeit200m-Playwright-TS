import type { Page } from '@playwright/test';

export class Header {
  constructor(readonly page: Page) {}

  locator() {
    return this.page.getByRole('banner');
  }

  link(name: string | RegExp) {
    return this.locator().getByRole('link', { name });
  }

  button(name: string | RegExp) {
    return this.locator().getByRole('button', { name });
  }
}
