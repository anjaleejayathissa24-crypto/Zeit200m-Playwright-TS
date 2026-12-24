
import { test } from '../../src/fixtures/auth.fixture';
import { openForm, checkRequiredFields, checkInputLength } from './form-validation.helpers';

test.describe('Announcements - Form Validation', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    await openForm(authenticatedPage, '/announcements', 'Announcements');
  });

  test('ANN_VAL_001 - Required fields', async ({ authenticatedPage }) => {
    await checkRequiredFields(authenticatedPage);
  });

  test('ANN_VAL_002 - Maximum input length', async ({ authenticatedPage }) => {
    await checkInputLength(authenticatedPage);
  });
});
