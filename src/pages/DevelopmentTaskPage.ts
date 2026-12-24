
import { expect, type Page, type Locator } from '@playwright/test';

export class DevelopmentTaskPage {
  readonly page: Page;

  readonly availableDomainsHeading: Locator;
  readonly assignedTasksHeading: Locator;
  readonly addDomainButton: Locator;
  readonly clearButtons: Locator;
  readonly availableDomainsSearch: Locator;
  readonly assignedTasksSearch: Locator;
  readonly tableViewButton: Locator;
  readonly assigneeViewButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.availableDomainsHeading = page.getByText('Available Domains', {
      exact: true
    }).first();
    this.availableDomainsSearch = page.getByRole('textbox').first();

    this.assignedTasksHeading = page.getByText('Assigned Tasks', {
      exact: true
    });

    this.addDomainButton = page.getByRole('button', {
      name: /add domain/i
    });

    this.clearButtons = page.getByRole('button', {
      name: /clear filters/i
    });

    this.assignedTasksSearch = page.getByPlaceholder(
      /search tasks, engineers, brands/i
    ).first();

    this.tableViewButton = page.getByRole('tab', {
      name: /^table$/i
    });

    this.assigneeViewButton = page.getByRole('tab', {
      name: /by assignee/i
    });
  }

  async open() {
    await this.page.goto('/development-task', {
      waitUntil: 'domcontentloaded'
    });
  }

  async waitForPage() {
    await expect(this.availableDomainsHeading).toBeVisible({ timeout: 15_000 });
    await expect(this.availableDomainsSearch).toBeVisible({ timeout: 15_000 });
    await expect(this.assignedTasksHeading).toBeVisible({ timeout: 15_000 });
  }

  async getBodyText() {
    return this.page.locator('body').innerText();
  }

  async getButtons() {
    return this.page.getByRole('button').allTextContents();
  }

  async getHeadings() {
    return this.page.locator('h1,h2,h3,h4').allTextContents();
  }

  async getInputs() {
    return this.page.locator(
      'input:not([type="hidden"]), textarea'
    ).evaluateAll(elements =>
      elements.map(element => {
        const input = element as HTMLInputElement;

        return {
          type: input.type,
          placeholder: input.placeholder,
          name: input.name,
          value: input.value,
          required: input.required
        };
      })
    );
  }

  async getDropdowns() {
    return this.page.locator('select').evaluateAll(elements =>
      elements.map(element => {
        const select = element as HTMLSelectElement;

        return {
          name: select.name,
          value: select.value,
          options: Array.from(select.options).map(option => ({
            text: option.text,
            value: option.value
          }))
        };
      })
    );
  }

  async getTableHeaders() {
    return this.page.locator('table thead th').allTextContents();
  }

  async getTableRows() {
    return this.page.locator('table tbody tr').count();
  }

  async searchAvailableDomains(value: string) {
    await this.availableDomainsSearch.fill(value);
  }

  async searchAssignedTasks(value: string) {
    await this.assignedTasksSearch.fill(value);
  }

  async clearSearches() {
    if (await this.availableDomainsSearch.count()) {
      await this.availableDomainsSearch.fill('');
    }

    if (await this.assignedTasksSearch.count()) {
      await this.assignedTasksSearch.fill('');
    }
  }

  async switchToTableView() {
    await this.tableViewButton.click();
  }

  async switchToAssigneeView() {
    await this.assigneeViewButton.click();
  }

  async clickAddDomain() {
    await this.addDomainButton.click();
  }

  async clearAllFilters() {
    const count = await this.clearButtons.count();

    for (let i = 0; i < count; i++) {
      const button = this.clearButtons.nth(i);

      if (await button.isVisible()) {
        await button.click();
        await this.page.waitForTimeout(300);
      }
    }
  }

  async takeScreenshot(path: string) {
    await this.page.screenshot({
      path,
      fullPage: true
    });
  }
}
