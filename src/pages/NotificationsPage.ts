import type { Page } from '@playwright/test';

export class NotificationsPage {
  constructor(readonly page: Page) {}

  async goto(path = '/notifications'): Promise<void> {
    await this.page.goto(path);
  }

  heading() {
    return this.page.getByRole('heading', { name: /notifications/i }).first();
  }

  items() {
    return this.page.getByRole('listitem');
  }
}
