import { test, expect } from '../../src/fixtures/auth.fixture';
import { expectFeatureUnavailable } from '../support';

test.describe('Attachments - positive', () => {
  test('confirms attachment management is not exposed in the account navigation', async ({ authenticatedPage }) => {
    await expectFeatureUnavailable(authenticatedPage, /attachments|files|uploads/i);
  });
});
