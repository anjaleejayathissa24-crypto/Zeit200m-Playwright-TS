import { test, expect } from '../../src/fixtures/auth.fixture';
import { expectFeatureUnavailable } from '../support';

test.describe('Comments - negative', () => {
  test('does not expose comments navigation for the signed-in account', async ({ authenticatedPage }) => {
    await expectFeatureUnavailable(authenticatedPage, /comments/i);
  });
});
