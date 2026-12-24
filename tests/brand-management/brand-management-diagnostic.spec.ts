
import { test, expect } from '../../src/fixtures/auth.fixture';
import { BrandManagementPage } from '../../src/pages/BrandManagementPage';

test('BM_DIAG_001 - Inspect Brand Management page', async ({
  authenticatedPage
}) => {
  const brandPage = new BrandManagementPage(authenticatedPage);

  await brandPage.open();

  console.log('CURRENT URL:', authenticatedPage.url());
  console.log('PAGE TITLE:', await authenticatedPage.title());

  console.log(
    'HEADINGS:',
    await authenticatedPage.locator('h1, h2, h3').allTextContents()
  );

  console.log(
    'INPUT FIELDS:',
    await authenticatedPage.locator('input').evaluateAll(elements =>
      elements.map(element => element.outerHTML)
    )
  );

  console.log(
    'TEXTAREAS:',
    await authenticatedPage.locator('textarea').evaluateAll(elements =>
      elements.map(element => element.outerHTML)
    )
  );

  console.log(
    'BUTTONS:',
    await authenticatedPage.locator('button').evaluateAll(elements =>
      elements.map(element => element.outerHTML)
    )
  );

  console.log(
    'DROPDOWNS:',
    await authenticatedPage
      .locator('select, [role="combobox"]')
      .evaluateAll(elements =>
        elements.map(element => element.outerHTML)
      )
  );

  console.log(
    'FILE UPLOADS:',
    await authenticatedPage.locator('input[type="file"]').evaluateAll(elements =>
      elements.map(element => element.outerHTML)
    )
  );

  console.log(
    'TABLES:',
    await brandPage.table.evaluateAll(elements =>
      elements.map(element => element.textContent ?? '')
    )
  );

  console.log(
    'PAGE CONTENT:',
    (await authenticatedPage.locator('body').innerText()).slice(0, 7000)
  );

  await expect(authenticatedPage.locator('body')).toBeVisible();
});
