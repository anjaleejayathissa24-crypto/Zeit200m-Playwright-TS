import type { Page } from '@playwright/test';
import { SearchBar } from '../components/SearchBar';
import { Table } from '../components/Table';

export class GroupManagementPage {
  readonly table: Table;
  readonly searchBar: SearchBar;

  constructor(readonly page: Page) {
    this.table = new Table(page);
    this.searchBar = new SearchBar(page, page.getByPlaceholder('Search groups...'));
  }

  async goto(path = '/groups'): Promise<void> {
    await this.page.goto(path);
  }

  heading() {
    return this.page.getByRole('heading', { name: /group management/i }).first();
  }

  createButton() {
    return this.page.getByRole('button', { name: 'Create Group', exact: true });
  }

  clearSearchButton() {
    return this.page.getByRole('button', { name: 'Clear search', exact: true }).last();
  }

  groupItems() {
    return this.page.getByRole('main').getByRole('listitem');
  }

  groupItem(name: string) {
    return this.groupItems().filter({ hasText: name });
  }

  createDialog() {
    return this.page.getByRole('dialog').last();
  }

  groupsTab() {
    return this.page.getByRole('tab', { name: /groups/i });
  }

  privilegesTab() {
    return this.page.getByRole('tab', { name: /privileges/i });
  }

  viewOptions() {
    return this.page.getByRole('radiogroup', { name: 'Groups view' });
  }
}
