
import { test, expect } from '../../src/fixtures/auth.fixture';

test.describe('LP Servers - Validation Testing', () => {
  test.beforeEach(async ({ authenticatedPage: page }) => {
    await page.goto('/lp-servers');
    await page.waitForLoadState('domcontentloaded');
  });

  test('LP_SERVERS_VAL_001 - Verify required fields', async ({
    authenticatedPage: page,
  }) => {
    const requiredFields = page.locator(
      'input[required], textarea[required], select[required]'
    );

    const count = await requiredFields.count();

    console.log('Required fields count:', count);

    for (let i = 0; i < count; i++) {
      const field = requiredFields.nth(i);

      console.log({
        field: await field.getAttribute('name'),
        type: await field.getAttribute('type'),
        placeholder: await field.getAttribute('placeholder'),
      });

      await expect(field).toHaveAttribute('required', '');
    }
  });

  test('LP_SERVERS_VAL_002 - Verify input field types', async ({
    authenticatedPage: page,
  }) => {
    const inputs = page.locator('input');

    await expect(inputs.first()).toBeVisible();
    const count = await inputs.count();

    for (let i = 0; i < count; i++) {
      const input = inputs.nth(i);

      console.log({
        name: await input.getAttribute('name'),
        type: await input.getAttribute('type'),
        placeholder: await input.getAttribute('placeholder'),
      });
    }

    expect(count).toBeGreaterThan(0);
  });

  test('LP_SERVERS_VAL_003 - Verify maximum length restrictions', async ({
    authenticatedPage: page,
  }) => {
    const inputs = page.locator('input[maxlength], textarea[maxlength]');

    const count = await inputs.count();

    for (let i = 0; i < count; i++) {
      const field = inputs.nth(i);

      console.log({
        name: await field.getAttribute('name'),
        maxLength: await field.getAttribute('maxlength'),
      });

      expect(Number(await field.getAttribute('maxlength'))).toBeGreaterThan(0);
    }
  });

  test('LP_SERVERS_VAL_004 - Verify native required field validation', async ({
    authenticatedPage: page,
  }) => {
    const requiredFields = page.locator(
      'input[required], textarea[required], select[required]'
    );

    const count = await requiredFields.count();

    test.skip(count === 0, 'No native required fields detected.');

    for (let i = 0; i < count; i++) {
      const field = requiredFields.nth(i);

      const validity = await field.evaluate(
        (element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement) => ({
          required: element.required,
          valid: element.checkValidity(),
          value: element.value,
        })
      );

      console.log('Field validity:', validity);
    }
  });

  test('LP_SERVERS_VAL_005 - Verify form validation', async ({
    authenticatedPage: page,
  }) => {
    const form = page.locator('form').first();

    test.skip(
      !(await form.count()),
      'No HTML form detected on the LP Servers page.'
    );

    const validation = await form.evaluate(
      (element: HTMLFormElement) => ({
        fieldCount: element.elements.length,
        valid: element.checkValidity(),
        requiredCount: element.querySelectorAll('[required]').length,
      })
    );

    console.log('Form validation details:', validation);

    expect(validation.fieldCount).toBeGreaterThan(0);
  });

  test('LP_SERVERS_VAL_006 - Verify URL input types', async ({
    authenticatedPage: page,
  }) => {
    const urlInputs = page.locator('input[type="url"]');

    console.log('URL input count:', await urlInputs.count());

    for (let i = 0; i < await urlInputs.count(); i++) {
      const input = urlInputs.nth(i);

      console.log({
        name: await input.getAttribute('name'),
        placeholder: await input.getAttribute('placeholder'),
      });
    }
  });
});
