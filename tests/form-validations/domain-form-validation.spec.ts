
import { test } from '../../src/fixtures/auth.fixture';
import { openForm, checkRequiredFields, checkInvalidURLs, checkInputLength } from './form-validation.helpers';

test.describe('Add Domain - Form Validation', () => {
  test.beforeEach(async ({ authenticatedPage }) => {
    await openForm(authenticatedPage, '/development-task', 'Available Domains');
  });

  test('DOMAIN_VAL_001 - Required fields', async ({ authenticatedPage }) => {
    await checkRequiredFields(authenticatedPage);
  });

  test('DOMAIN_VAL_002 - Invalid URL', async ({ authenticatedPage }) => {
    await checkInvalidURLs(authenticatedPage);
  });

  test('DOMAIN_VAL_003 - Maximum input length', async ({ authenticatedPage }) => {
    await checkInputLength(authenticatedPage);
  });
});
