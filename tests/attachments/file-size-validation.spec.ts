import { test, expect } from '../../src/fixtures/auth.fixture';
import { expectFeatureUnavailable } from '../support';

test.describe('File size validation', () => {
  test('confirms attachment size validation is not exposed without an upload page', async ({ authenticatedPage }) => {
    await expectFeatureUnavailable(authenticatedPage, /attachments|files|uploads/i);
  });
});
