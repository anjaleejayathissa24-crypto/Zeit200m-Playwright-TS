import type { Page } from '@playwright/test';
import { SearchBar } from '../components/SearchBar';
import { Table } from '../components/Table';

export class ReportedTasksPage {
  readonly table: Table;
  readonly searchBar: SearchBar;

  constructor(readonly page: Page) {
    this.table = new Table(page, page.getByRole('table').first());
    this.searchBar = new SearchBar(page, page.locator('#rt-search'));
  }

  async goto(path = '/reporting-tasks'): Promise<void> {
    await this.page.goto(path);
  }

  heading() {
    return this.page.getByRole('heading', { name: /reporting tasks/i }).first();
  }

  filters() {
    return this.page.getByRole('group', { name: 'Reporting task filters' });
  }

  addTaskButton() {
    return this.page.getByRole('button', { name: 'Add Task' });
  }

  trackButton() {
    return this.page.getByRole('button', { name: 'Track', exact: true });
  }

  archivesButton() {
    return this.page.getByRole('button', { name: 'Archives', exact: true });
  }

  toolsAndGuideButton() {
    return this.page.getByRole('button', { name: 'Tools & Guide', exact: true });
  }

  brandFilterButton() {
    return this.filters().getByRole('button', { name: 'All Brands' });
  }

  issueTypeFilterButton() {
    return this.filters().getByRole('button', { name: 'All Issue Types' });
  }

  creatorFilterButton() {
    return this.filters().getByRole('button', { name: 'All Creators' });
  }

  clearFiltersButton() {
    return this.filters().getByRole('button', { name: 'Clear filters' });
  }

  onlyDdosToggle() {
    return this.page.locator('#rt-only-ddos');
  }

  repeatingUrlsToggle() {
    return this.page.locator('#rt-repeating');
  }
}
