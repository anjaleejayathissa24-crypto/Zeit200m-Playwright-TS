
import type { Page, Locator } from '@playwright/test';

export class ContentPoolPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async open() {
    await this.page.goto(
      process.env.CONTENT_POOL_ROUTE || '/content-pools'
    );
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.getByRole('heading', {
      name: /^content pools$/i
    }).waitFor({ state: 'visible' });
  }

  async getHeadings(): Promise<string[]> {
    return await this.page.locator('h1,h2,h3').allTextContents();
  }

  async getButtons(): Promise<string[]> {
    return await this.page.getByRole('button').allTextContents();
  }

  async getInputs(): Promise<Array<{
    type: string;
    placeholder: string;
    name: string;
    value: string;
  }>> {
    return await this.page.locator('input').evaluateAll(
      (elements: HTMLInputElement[]) => elements.map(el => ({
        type: el.type,
        placeholder: el.placeholder,
        name: el.name,
        value: el.value,
      }))
    );
  }

  async getFileInputCount(): Promise<number> {
    return await this.page.locator('input[type="file"]').count();
  }

  async getTableHeaders(): Promise<string[]> {
    return await this.page.locator('table th').allTextContents();
  }

  async getTableRowCount(): Promise<number> {
    return await this.page.locator('table tbody tr').count();
  }

  async getPageText(): Promise<string> {
    return await this.page.locator('body').innerText();
  }

  async takeScreenshot(path: string): Promise<void> {
    await this.page.screenshot({ path, fullPage: true });
  }

  async verifyPageLoaded(): Promise<void> {
    await this.page.locator('body').waitFor({ state: 'visible' });
  }

  async inspectPage() {
    console.log('CURRENT URL:', this.page.url());
    console.log('PAGE TITLE:', await this.page.title());

    console.log(
      'HEADINGS:',
      await this.page.locator('h1,h2,h3').allTextContents()
    );

    console.log(
      'BUTTONS:',
      await this.page.getByRole('button').allTextContents()
    );

    console.log(
      'TABS:',
      await this.page.getByRole('tab').allTextContents()
    );

    console.log(
      'LINKS:',
      await this.page.locator('a').allTextContents()
    );

    console.log(
      'INPUTS:',
      await this.page.locator('input').evaluateAll(elements =>
        elements.map(el => ({
          type: (el as HTMLInputElement).type,
          placeholder: (el as HTMLInputElement).placeholder,
          name: (el as HTMLInputElement).name,
          value: (el as HTMLInputElement).value
        }))
      )
    );

    console.log(
      'TEXTAREAS:',
      await this.page.locator('textarea').count()
    );

    console.log(
      'TABLE HEADERS:',
      await this.page.locator('table th').allTextContents()
    );

    console.log(
      'TABLE ROWS:',
      await this.page.locator('table tbody tr').count()
    );
  }
}
