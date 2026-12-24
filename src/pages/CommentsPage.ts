import type { Page } from '@playwright/test';

export class CommentsPage {
  constructor(readonly page: Page) {}

  async goto(path = '/comments'): Promise<void> {
    await this.page.goto(path);
  }

  commentList() {
    return this.page.getByRole('list', { name: /comments/i });
  }

  commentInput() {
    return this.page.getByRole('textbox', { name: /comment/i });
  }

  submitButton() {
    return this.page.getByRole('button', { name: /post|send|add comment/i });
  }

  async addComment(text: string): Promise<void> {
    await this.commentInput().fill(text);
    await this.submitButton().click();
  }
}
