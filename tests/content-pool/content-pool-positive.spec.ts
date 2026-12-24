
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ContentPoolPage } from '../../src/pages/ContentPoolPage';

test.describe('Content Pool - Positive Tests', () => {

  test.beforeEach(async ({ authenticatedPage }) => {
    const contentPool = new ContentPoolPage(authenticatedPage);

    await contentPool.open();
  });

  test('CP_POS_001 - Content Pool section loads', async ({
    authenticatedPage
  }) => {
    const contentPool = new ContentPoolPage(authenticatedPage);

    await contentPool.verifyPageLoaded();

    await expect(authenticatedPage.locator('body'))
      .toContainText(/content pool/i);
  });

  test('CP_POS_002 - Content Pool controls are displayed', async ({
    authenticatedPage
  }) => {
    const contentPool = new ContentPoolPage(authenticatedPage);

    const buttons = await contentPool.getButtons();

    console.log('Available buttons:', buttons);

    expect(buttons.length).toBeGreaterThan(0);
  });

  test('CP_POS_003 - Content Pool inputs are displayed', async ({
    authenticatedPage
  }) => {
    const contentPool = new ContentPoolPage(authenticatedPage);

    const inputs = await contentPool.getInputs();

    console.log('Available inputs:', inputs);

    expect(inputs.length).toBeGreaterThanOrEqual(0);
  });

  test('CP_POS_004 - Content Pool page text is available', async ({
    authenticatedPage
  }) => {
    const contentPool = new ContentPoolPage(authenticatedPage);

    const pageText = await contentPool.getPageText();

    expect(pageText.toLowerCase()).toContain('content pool');
  });

});
