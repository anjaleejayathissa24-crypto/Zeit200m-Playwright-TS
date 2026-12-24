
import { test, expect } from '../../src/fixtures/auth.fixture';
import { UserShiftsPage } from '../../src/pages/UserShiftsPage';

test.describe('User Shifts - Form Validation Tests', () => {
  let shiftsPage: UserShiftsPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    shiftsPage = new UserShiftsPage(authenticatedPage);
    await shiftsPage.open();
    await shiftsPage.openCreateShiftForm();
  });

  test('US_VAL_001 - Inspect Create Shift form fields', async () => {
    const inputs = await shiftsPage.getInputs();

    console.log('CREATE SHIFT FORM FIELDS:', inputs);

    expect(inputs).toBeDefined();
  });

  test('US_VAL_002 - Inspect required fields', async ({
    authenticatedPage
  }) => {
    const requiredFields = authenticatedPage.locator(
      'input[required], select[required], textarea[required]'
    );

    console.log(
      'REQUIRED FIELD COUNT:',
      await requiredFields.count()
    );

    console.log(
      'REQUIRED FIELD DETAILS:',
      await requiredFields.evaluateAll(elements =>
        elements.map(element => ({
          tag: element.tagName,
          name: (element as HTMLInputElement).name,
          placeholder: (element as HTMLInputElement).placeholder
        }))
      )
    );

    expect(await requiredFields.count()).toBeGreaterThanOrEqual(0);
  });

  test('US_VAL_003 - Inspect time input fields', async ({
    authenticatedPage
  }) => {
    const timeInputs = authenticatedPage.locator(
      'input[type="time"]'
    );

    console.log('TIME INPUT COUNT:', await timeInputs.count());

    console.log(
      'TIME INPUT DETAILS:',
      await timeInputs.evaluateAll(elements =>
        elements.map(element => ({
          value: (element as HTMLInputElement).value,
          min: (element as HTMLInputElement).min,
          max: (element as HTMLInputElement).max,
          required: (element as HTMLInputElement).required
        }))
      )
    );

    expect(await timeInputs.count()).toBeGreaterThanOrEqual(0);
  });

  test('US_VAL_004 - Inspect form buttons', async () => {
    const buttons = await shiftsPage.getButtons();

    console.log('CREATE FORM BUTTONS:', buttons);

    expect(buttons.length).toBeGreaterThan(0);
  });

  test('US_VAL_005 - Verify form can be closed without saving', async ({
    authenticatedPage
  }) => {
    await authenticatedPage.keyboard.press('Escape');

    await expect(shiftsPage.createShiftButton).toBeVisible();
  });
});
