
import { test } from '../../src/fixtures/auth.fixture';
import {
  openForm,
  checkRequiredFields,
  checkInvalidEmail,
  checkInputLength
} from './form-validation.helpers';

test.describe('User Management - Form Validation', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    await openForm(authenticatedPage, '/users', 'User Management');
  });

  test('USER_VAL_001 - Required fields', async ({ authenticatedPage }) => {
    await checkRequiredFields(authenticatedPage);
  });

  test('USER_VAL_002 - Invalid email', async ({ authenticatedPage }) => {
    await checkInvalidEmail(authenticatedPage);
  });

  test('USER_VAL_003 - Maximum input length', async ({ authenticatedPage }) => {
    await checkInputLength(authenticatedPage);
  });
});
