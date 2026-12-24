
import { test, expect } from '../../src/fixtures/auth.fixture';
import { SessionManagementPage } from '../../src/pages/SessionManagementPage';

test.describe('Session Management - search', () => {
  test('filters session rows and restores them when cleared', async ({ authenticatedPage }) => {
    const sessionsPage = new SessionManagementPage(authenticatedPage);
    await sessionsPage.open();

    const currentSessionRow = sessionsPage.sessionRows.filter({ hasText: 'Current' });
    const matchingRow = currentSessionRow.first();
    await expect(matchingRow).toBeVisible();

    await sessionsPage.searchInput.fill(`no-matching-session-${Date.now()}`);
    await expect(matchingRow).toBeHidden();

    await sessionsPage.searchInput.clear();
    await expect(matchingRow).toBeVisible();
  });
});
