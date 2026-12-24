import type { Page } from '@playwright/test';

export class SettingsPage {
  constructor(readonly page: Page) {}

  async goto(path = '/settings'): Promise<void> {
    await this.page.goto(path);
  }

  heading() {
    return this.page.getByRole('heading', { name: /settings/i }).first();
  }

  saveButton() {
    return this.page.getByRole('button', { name: /save|update/i });
  }

  async save(): Promise<void> {
    await this.saveButton().click();
  }
}
