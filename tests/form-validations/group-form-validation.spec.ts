
import { test } from '../../src/fixtures/auth.fixture';
import { openForm, checkRequiredFields, checkInputLength } from './form-validation.helpers';

test.describe('Group Management - Form Validation', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    await openForm(authenticatedPage, '/groups', 'Group Management');
  });

  test('GROUP_VAL_001 - Required fields', async ({ authenticatedPage }) => {
    await checkRequiredFields(authenticatedPage);
  });

  test('GROUP_VAL_002 - Maximum input length', async ({ authenticatedPage }) => {
    await checkInputLength(authenticatedPage);
  });
});
