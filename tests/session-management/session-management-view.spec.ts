import { test, expect } from '../../src/fixtures/auth.fixture';
import { SessionManagementPage } from '../../src/pages/SessionManagementPage';

test.describe('Session Management - session table', () => {
  test('displays the expected session details columns', async ({ authenticatedPage }) => {
    const sessionsPage = new SessionManagementPage(authenticatedPage);
    await sessionsPage.open();

    await expect(sessionsPage.sessionTable.getByRole('columnheader')).toHaveText([
      'Name',
      'Group',
      'Device / IP',
      'Signed in',
      'Last active',
      'Status',
      'Actions',
    ]);
  });
});
