
import { test } from '../../src/fixtures/auth.fixture';
import {
  openForm,
  checkRequiredFields,
  checkInvalidURLs,
  checkInputLength
} from './form-validation.helpers';

test.describe('Screenshot Taker - Form Validation', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    await openForm(
      authenticatedPage,
      '/screenshot-taker',
      'Screenshot Taker'
    );
  });

  test('SCREENSHOT_VAL_001 - Required fields', async ({ authenticatedPage }) => {
    await checkRequiredFields(authenticatedPage);
  });

  test('SCREENSHOT_VAL_002 - Invalid URLs', async ({ authenticatedPage }) => {
    await checkInvalidURLs(authenticatedPage);
  });

  test('SCREENSHOT_VAL_003 - Maximum input length', async ({ authenticatedPage }) => {
    await checkInputLength(authenticatedPage);
  });
});
