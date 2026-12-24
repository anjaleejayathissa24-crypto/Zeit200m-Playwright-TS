import type { Locator, Page } from '@playwright/test';

export class FileUploader {
  readonly locator: Locator;

  constructor(readonly page: Page, locator?: Locator) {
    this.locator = locator ?? page.locator('input[type="file"]').first();
  }

  setFiles(paths: string | string[]): Promise<void> {
    return this.locator.setInputFiles(paths);
  }

  clear(): Promise<void> {
    return this.locator.setInputFiles([]);
  }
}
