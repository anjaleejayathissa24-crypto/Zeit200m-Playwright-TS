
import { expect, type Page, type Locator } from '@playwright/test';

export class AnnouncementsPage {
  readonly page: Page;

  readonly searchInput: Locator;
  readonly newAnnouncementButton: Locator;
  readonly heading: Locator;
  readonly table: Locator;
  readonly rows: Locator;
  readonly pagination: Locator;

  constructor(page: Page) {
    this.page = page;

    this.searchInput = page.getByPlaceholder(
      /search title or message/i
    );

    this.newAnnouncementButton = page.getByRole('button', {
      name: /new announcement/i
    });

    this.heading = page.getByRole('heading', {
      name: 'Announcements',
      exact: true
    });

    this.table = page.getByRole('table').first();

    this.rows = page.locator('tbody tr');

    this.pagination = page.getByRole('main').getByRole('button', {
      name: /^\d+$/
    }).first();
  }

  async open() {
    const announcementsResponse = this.page.waitForResponse((response) =>
      new URL(response.url()).pathname === '/api/announcements/my' &&
      response.request().method() === 'GET'
    );

    await this.page.goto('/announcements');
    await this.page.waitForLoadState('domcontentloaded');
    const response = await announcementsResponse;
    if (!response.ok()) {
      throw new Error(`Failed to load announcements: HTTP ${response.status()}`);
    }

    await expect(this.heading).toBeVisible();
    await expect(this.table).toBeVisible();
    await expect(
      this.page.getByRole('tablist', { name: 'Announcement sections' })
        .getByRole('tab', { name: /^Sent(?:\s+\d+)?$/i }),
    ).toBeVisible({ timeout: 15_000 });
  }

  async verifyPage() {
    await expect(this.page).toHaveURL(/\/announcements/);
    await expect(
      this.page.getByText('Announcements', { exact: true }).first()
    ).toBeVisible();
  }

  async search(value: string) {
    await this.searchInput.fill(value);
  }

  async clearSearch() {
    await this.searchInput.clear();
  }

  async openNewAnnouncement() {
    await this.newAnnouncementButton.click();
  }

  async selectTab(name: 'Sent' | 'Templates' | 'Incident Mode') {
    await this.page.getByRole('tablist', { name: 'Announcement sections' })
      .getByRole('tab', { name, exact: true })
      .click();
  }

  getAnnouncementRow(title: string) {
    return this.rows.filter({ hasText: title }).first();
  }

  async clickRowAction(
    row: Locator,
    action: 'view' | 'recipients' | 'resend' | 'delete'
  ) {
    const patterns = {
      view: /view|details/i,
      recipients: /recipient|users/i,
      resend: /resend|repeat|send again/i,
      delete: /delete|remove/i
    };

    const button = row.locator(
      'button[aria-label], button[title]'
    ).filter({
      has: this.page.locator(
        `[aria-label], [title]`
      )
    });

    const actionButton = row.locator(
      `button[aria-label*="${action}" i],
       button[title*="${action}" i]`
    );

    if (await actionButton.count() > 0) {
      await actionButton.first().click();
      return;
    }

    const buttons = row.getByRole('button');

    for (let i = 0; i < await buttons.count(); i++) {
      const current = buttons.nth(i);

      const accessibleName =
        await current.getAttribute('aria-label') ||
        await current.getAttribute('title') ||
        await current.innerText().catch(() => '');

      if (patterns[action].test(accessibleName)) {
        await current.click();
        return;
      }
    }

    throw new Error(
      `Could not identify ${action} button for announcement row. Inspect its accessible name.`
    );
  }

  async getRowCount() {
    return await this.rows.count();
  }

  async getTableHeaders() {
    return await this.page.getByRole('columnheader').allTextContents();
  }

  async getButtons() {
    return await this.page.getByRole('button').allTextContents();
  }
}
