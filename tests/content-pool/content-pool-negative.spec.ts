
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ContentPoolPage } from '../../src/pages/ContentPoolPage';

test.describe('Content Pool - Negative Tests', () => {

  test.beforeEach(async ({ authenticatedPage }) => {
    const contentPool = new ContentPoolPage(authenticatedPage);

    await contentPool.open();
  });

  test('CP_NEG_001 - Page should not display application error', async ({
    authenticatedPage
  }) => {
    const pageText = await authenticatedPage.locator('body').innerText();

    expect(pageText).not.toMatch(/internal server error/i);
  });

  test('CP_NEG_002 - Page should not display an unexpected crash', async ({
    authenticatedPage
  }) => {
    const pageText = await authenticatedPage.locator('body').innerText();

    expect(pageText).not.toMatch(/application error/i);
  });

  test('CP_NEG_003 - Content Pool should remain accessible after reload', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.reload();

    await authenticatedPage.waitForLoadState('domcontentloaded');

    await expect(authenticatedPage.locator('body'))
      .toContainText(/content pool/i);
  });

});
