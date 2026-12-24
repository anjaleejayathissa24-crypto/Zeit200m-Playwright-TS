import { test, expect } from '../../src/fixtures/auth.fixture';
import { expectFeatureUnavailable } from '../support';

test.describe('Attachments - negative', () => {
  test('does not expose attachment navigation for the signed-in account', async ({ authenticatedPage }) => {
    await expectFeatureUnavailable(authenticatedPage, /attachments|files|uploads/i);
  });
});
