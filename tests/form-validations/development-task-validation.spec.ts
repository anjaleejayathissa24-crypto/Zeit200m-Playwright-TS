
import { test } from '../../src/fixtures/auth.fixture';
import {
  openForm,
  checkRequiredFields,
  checkInvalidURLs,
  checkInputLength
} from './form-validation.helpers';

test.describe('Development Tasks - Form Validation', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    await openForm(
      authenticatedPage,
      '/development-task',
      'Available Domains'
    );
  });

  test('DEV_VAL_001 - Required fields', async ({ authenticatedPage }) => {
    await checkRequiredFields(authenticatedPage);
  });

  test('DEV_VAL_002 - Invalid URLs', async ({ authenticatedPage }) => {
    await checkInvalidURLs(authenticatedPage);
  });

  test('DEV_VAL_003 - Maximum input length', async ({ authenticatedPage }) => {
    await checkInputLength(authenticatedPage);
  });
});
