import { test, expect } from '../../src/fixtures/auth.fixture';
import { expectFeatureUnavailable } from '../support';

test.describe('Comments - positive', () => {
  test('confirms comments are not exposed in the account navigation', async ({ authenticatedPage }) => {
    await expectFeatureUnavailable(authenticatedPage, /comments/i);
  });
});
