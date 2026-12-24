
import { test } from '../../src/fixtures/auth.fixture';
import {
  openForm,
  checkRequiredFields,
  checkInvalidURLs,
  checkInputLength
} from './form-validation.helpers';

test.describe('Content Pool - Form Validation', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    await openForm(authenticatedPage, '/content-pools', 'Content Pools');
  });

  test('CONTENT_VAL_001 - Required fields', async ({ authenticatedPage }) => {
    await checkRequiredFields(authenticatedPage);
  });

  test('CONTENT_VAL_002 - Invalid URLs', async ({ authenticatedPage }) => {
    await checkInvalidURLs(authenticatedPage);
  });

  test('CONTENT_VAL_003 - Maximum input length', async ({ authenticatedPage }) => {
    await checkInputLength(authenticatedPage);
  });
});
