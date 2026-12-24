
import { test, expect } from '@playwright/test';
import { openRolePage, getRoleUrl, type UserRole } from './rbac.helpers';

const roles: UserRole[] = ['admin', 'partner', 'user'];

test.describe('RBAC - Delete Permissions', () => {
  for (const role of roles) {
    test(`${role.toUpperCase()} - Delete button permission`, async ({ browser }) => {
      const { page, close } = await openRolePage(
        browser, role, getRoleUrl(role)
      );

      try {
        const expected = process.env[`RBAC_${role.toUpperCase()}_CAN_DELETE`];

        test.skip(
          !['true', 'false'].includes(expected || ''),
          'Configure delete permission for this role'
        );

        const button = page.getByRole('button', {
          name: /delete|remove/i
        }).first();

        if (expected === 'true') {
          await expect(button).toBeVisible();
          await expect(button).toBeEnabled();
        } else {
          await expect(button).toBeHidden();
        }
      } finally {
        await close();
      }
    });
  }
});
