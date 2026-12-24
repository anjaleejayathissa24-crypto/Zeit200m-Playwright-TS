import type { Page } from '@playwright/test';
import { SearchBar } from '../components/SearchBar';
import { Table } from '../components/Table';

export class TasksPage {
  readonly table: Table;
  readonly searchBar: SearchBar;

  constructor(readonly page: Page) {
    this.table = new Table(page);
    this.searchBar = new SearchBar(page);
  }

  async goto(path = '/tasks'): Promise<void> {
    await this.page.goto(path);
  }

  heading() {
    return this.page.getByRole('heading', { name: /tasks/i }).first();
  }

  createButton() {
    return this.page.getByRole('button', { name: /create|add|new task/i });
  }
}
