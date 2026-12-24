
import { test } from '@playwright/test';
import { openRolePage, expectAccessAllowed } from './rbac.helpers';

test('RBAC_USER_001 - User can access configured user page', async ({ browser }) => {
  const route = process.env.RBAC_USER_PAGE;
  test.skip(!route, 'Configure RBAC_USER_PAGE');

  const { page, close } = await openRolePage(browser, 'user', route!);

  try {
    await expectAccessAllowed(page);
  } finally {
    await close();
  }
});
