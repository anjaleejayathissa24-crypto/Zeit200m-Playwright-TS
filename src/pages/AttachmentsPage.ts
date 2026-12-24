import type { Page } from '@playwright/test';
import { FileUploader } from '../components/FileUploader';

export class AttachmentsPage {
  readonly uploader: FileUploader;

  constructor(readonly page: Page) {
    this.uploader = new FileUploader(page);
  }

  async goto(path = '/attachments'): Promise<void> {
    await this.page.goto(path);
  }

  attachment(name: string | RegExp) {
    return this.page.getByRole('link', { name });
  }

  uploadButton() {
    return this.page.getByRole('button', { name: /upload|attach/i });
  }
}
