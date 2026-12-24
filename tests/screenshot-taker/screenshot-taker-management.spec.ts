import { test, expect } from '../../src/fixtures/auth.fixture';
import { ScreenshotTakerPage } from '../../src/pages/ScreenshotTakerPage';

test('ST_038 - Inspect website selection controls', async ({
  authenticatedPage
}) => {
  const screenshotPage = new ScreenshotTakerPage(authenticatedPage);

  await screenshotPage.open();

  console.log(
    'Native/ARIA checkbox count:',
    await screenshotPage.getSelectionControlCount()
  );

  console.log(
    'All buttons:',
    await authenticatedPage.locator('button').evaluateAll(buttons =>
      buttons.map(button => ({
        text: button.textContent?.trim(),
        ariaLabel: button.getAttribute('aria-label'),
        title: button.getAttribute('title'),
        html: button.outerHTML
      }))
    )
  );

  await expect(
    authenticatedPage.getByText(/assigned website previews/i)
  ).toBeVisible();
});