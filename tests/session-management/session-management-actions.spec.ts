
import { test, expect } from '../../src/fixtures/auth.fixture';
import { SessionManagementPage } from '../../src/pages/SessionManagementPage';

test.describe('Session Management - actions', () => {
  test('shows bulk revoke and protects the current session', async ({ authenticatedPage }) => {
    const sessionsPage = new SessionManagementPage(authenticatedPage);
    await sessionsPage.open();

    await expect(sessionsPage.revokeButton).toBeVisible();

    const currentSessionRow = sessionsPage.sessionRows.filter({ hasText: 'Current' });
    await expect(currentSessionRow).toBeVisible();
    await expect(currentSessionRow.getByRole('button', { name: /revoke/i })).toHaveCount(0);
  });
});
