
import { test, expect } from '../../src/fixtures/auth.fixture';

test('MW_DIAG_001 - Inspect Manual Wayback page', async ({
  authenticatedPage
}) => {
  await authenticatedPage.goto('/do-wayback');

  await authenticatedPage.waitForLoadState('domcontentloaded');

  console.log('PAGE URL:', authenticatedPage.url());

  console.log(
    'PAGE TITLE:',
    await authenticatedPage.title()
  );

  console.log(
    'HEADINGS:',
    await authenticatedPage.locator('h1, h2, h3').allTextContents()
  );

  console.log(
    'INPUTS:',
    await authenticatedPage.locator('input, textarea').evaluateAll(
      elements => elements.map(element => ({
        tag: element.tagName,
        type: (element as HTMLInputElement).type,
        placeholder: element.getAttribute('placeholder'),
        name: element.getAttribute('name'),
        ariaLabel: element.getAttribute('aria-label')
      }))
    )
  );

  console.log(
    'BUTTONS:',
    await authenticatedPage.locator('button').evaluateAll(
      buttons => buttons.map(button => ({
        text: (button.textContent ?? '').trim(),
        ariaLabel: button.getAttribute('aria-label'),
        disabled: (button as HTMLButtonElement).disabled
      }))
    )
  );

  console.log(
    'PAGE TEXT:',
    (await authenticatedPage.locator('body').innerText()).slice(0, 6000)
  );

  await expect(authenticatedPage.locator('body')).toBeVisible();
});
