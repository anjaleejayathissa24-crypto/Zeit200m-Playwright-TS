
import { test } from '@playwright/test';
import {
  openRolePage,
  expectAccessAllowed,
  expectAccessDenied,
  type UserRole
} from './rbac.helpers';

const roles: UserRole[] = ['admin', 'partner', 'user'];

test.describe('RBAC - Page Access', () => {
  for (const role of roles) {
    test(`${role.toUpperCase()} - Page access permission`, async ({ browser }) => {
      const allowed = process.env[`RBAC_${role.toUpperCase()}_PAGE_ALLOWED`];

      test.skip(
        !['true', 'false'].includes(allowed || ''),
        `Set RBAC_${role.toUpperCase()}_PAGE_ALLOWED to true or false`
      );

      const route = process.env.RBAC_TEST_PAGE;
      test.skip(!route, 'Configure RBAC_TEST_PAGE');

      const { page, close } = await openRolePage(browser, role, route!);

      try {
        if (allowed === 'true') {
          await expectAccessAllowed(page);
        } else {
          await expectAccessDenied(page);
        }
      } finally {
        await close();
      }
    });
  }
});
