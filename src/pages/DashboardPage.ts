import type { Page } from '@playwright/test';

export class DashboardPage {
  constructor(readonly page: Page) {}

  async goto(path = '/dashboard'): Promise<void> {
    await this.page.goto(path);
  }

  heading() {
    return this.page.getByRole('heading', { name: /dashboard/i }).first();
  }

  widget(name: string | RegExp) {
    return this.page.getByRole('region', { name });
  }
}
