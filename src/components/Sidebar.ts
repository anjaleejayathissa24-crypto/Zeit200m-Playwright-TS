import type { Page } from '@playwright/test';

export class Sidebar {
  constructor(readonly page: Page) {}

  locator() {
    return this.page.getByRole('complementary').first();
  }

  link(name: string | RegExp) {
    return this.locator().getByRole('link', { name });
  }

  navigate(name: string | RegExp): Promise<void> {
    return this.link(name).click();
  }
}
