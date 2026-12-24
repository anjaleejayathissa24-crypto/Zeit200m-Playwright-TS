
import { test, expect } from '@playwright/test';
import { openRolePage, getRoleUrl, type UserRole } from './rbac.helpers';

const roles: UserRole[] = ['admin', 'partner', 'user'];

test.describe('RBAC - Edit Permissions', () => {
  for (const role of roles) {
    test(`${role.toUpperCase()} - Edit button permission`, async ({ browser }) => {
      const { page, close } = await openRolePage(
        browser, role, getRoleUrl(role)
      );

      try {
        const expected = process.env[`RBAC_${role.toUpperCase()}_CAN_EDIT`];

        test.skip(
          !['true', 'false'].includes(expected || ''),
          'Configure edit permission for this role'
        );

        const button = page.getByRole('button', {
          name: /edit/i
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
