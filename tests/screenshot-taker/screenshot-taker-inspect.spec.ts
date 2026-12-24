
import { test } from '../../src/fixtures/auth.fixture';

test('Inspect Screenshot Taker UI', async ({ authenticatedPage }) => {
  await authenticatedPage.goto(
    'https://partnertest.200m.website/screenshot-taker'
  );

  await authenticatedPage.waitForLoadState('domcontentloaded');

  console.log(
    'PAGE TITLE:',
    await authenticatedPage.title()
  );

  console.log(
    'HEADINGS:',
    await authenticatedPage.getByRole('heading').allTextContents()
  );

  console.log(
    'BUTTONS:',
    await authenticatedPage.getByRole('button').allTextContents()
  );

  console.log(
    'TEXTBOXES:',
    await authenticatedPage.getByRole('textbox').count()
  );

  console.log(
    'INPUT DETAILS:',
    await authenticatedPage.locator('input').evaluateAll(inputs =>
      inputs.map(input => ({
        type: input.getAttribute('type'),
        placeholder: input.getAttribute('placeholder'),
        name: input.getAttribute('name'),
        value: (input as HTMLInputElement).value
      }))
    )
  );

  console.log(
    'SELECTS:',
    await authenticatedPage.locator('select').evaluateAll(selects =>
      selects.map(select => ({
        name: select.getAttribute('name'),
        options: Array.from((select as HTMLSelectElement).options).map(option => option.text)
      }))
    )
  );

  console.log(
    'VISIBLE TEXT:',
    (await authenticatedPage.locator('body').innerText()).slice(0, 5000)
  );

  await authenticatedPage.screenshot({
    path: 'screenshot-taker-inspection.png',
    fullPage: true
  });
});
