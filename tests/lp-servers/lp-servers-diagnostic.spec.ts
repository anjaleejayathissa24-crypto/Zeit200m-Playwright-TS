
import { test } from '../../src/fixtures/auth.fixture';

test.describe('LP Servers - Diagnostic Testing', () => {
  test('LP_SERVERS_DIAG_001 - Inspect LP Servers page', async ({
    authenticatedPage: page,
  }) => {
    await page.goto('/lp-servers');
    await page.waitForLoadState('domcontentloaded');

    console.log('===== LP SERVERS DIAGNOSTIC =====');
    console.log('URL:', page.url());
    console.log('TITLE:', await page.title());

    console.log('\n===== HEADINGS =====');
    console.log(await page.locator('h1,h2,h3').allTextContents());

    console.log('\n===== BUTTONS =====');
    console.log(await page.getByRole('button').allTextContents());

    console.log('\n===== INPUTS =====');
    console.log(await page.locator('input').evaluateAll(inputs =>
      inputs.map(el => {
        const input = el as HTMLInputElement;
        return {
          type: input.type,
          name: input.name,
          placeholder: input.placeholder,
          value: input.value,
          required: input.required,
          ariaLabel: input.getAttribute('aria-label'),
        };
      })
    ));

    console.log('\n===== TEXTAREAS =====');
    console.log(await page.locator('textarea').evaluateAll(elements =>
      elements.map(el => {
        const textarea = el as HTMLTextAreaElement;
        return {
          name: textarea.name,
          placeholder: textarea.placeholder,
          required: textarea.required,
        };
      })
    ));

    console.log('\n===== SELECT ELEMENTS =====');
    console.log(await page.locator('select').evaluateAll(elements =>
      elements.map(el => {
        const select = el as HTMLSelectElement;
        return {
          name: select.name,
          options: Array.from(select.options).map(option => option.text),
        };
      })
    ));

    console.log('\n===== TABLE HEADERS =====');
    console.log(await page.locator('table thead').allTextContents());

    console.log('\n===== TABLE ROWS =====');
    console.log(await page.locator('table tbody tr').allTextContents());

    console.log('\n===== LINKS =====');
    console.log(await page.locator('a').evaluateAll(links =>
      links.map(link => ({
        text: link.textContent?.trim(),
        href: link.getAttribute('href'),
      }))
    ));

    console.log('\n===== CHECKBOXES =====');
    console.log('Checkbox count:', await page.locator('input[type="checkbox"]').count());

    await page.screenshot({
      path: 'test-results/lp-servers-diagnostic.png',
      fullPage: true,
    });

    console.log('===== DIAGNOSTIC COMPLETED =====');
  });
});
