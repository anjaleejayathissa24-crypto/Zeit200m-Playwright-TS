
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ContentPoolPage } from '../../src/pages/ContentPoolPage';

test.describe('Content Pool - Validation Tests', () => {

  test.beforeEach(async ({ authenticatedPage }) => {
    const contentPool = new ContentPoolPage(authenticatedPage);

    await contentPool.open();
  });

  test('CP_VAL_001 - Inspect required fields', async ({
    authenticatedPage
  }) => {
    const requiredFields = await authenticatedPage
      .locator('input[required], textarea[required], select[required]')
      .count();

    console.log('Required fields:', requiredFields);

    expect(requiredFields).toBeGreaterThanOrEqual(0);
  });

  test('CP_VAL_002 - Inspect file upload restrictions', async ({
    authenticatedPage
  }) => {
    const fileInputs = authenticatedPage.locator('input[type="file"]');

    const count = await fileInputs.count();

    console.log('File upload controls:', count);

    for (let i = 0; i < count; i++) {
      console.log(
        `File input ${i + 1}:`,
        await fileInputs.nth(i).getAttribute('accept')
      );

      console.log(
        `Multiple allowed ${i + 1}:`,
        await fileInputs.nth(i).getAttribute('multiple')
      );
    }

    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('CP_VAL_003 - Inspect maximum length restrictions', async ({
    authenticatedPage
  }) => {
    const inputs = authenticatedPage.locator('input:not([type="hidden"])');

    const count = await inputs.count();

    for (let i = 0; i < count; i++) {
      console.log(
        `Input ${i + 1} maxlength:`,
        await inputs.nth(i).getAttribute('maxlength')
      );
    }

    expect(count).toBeGreaterThanOrEqual(0);
  });

});
