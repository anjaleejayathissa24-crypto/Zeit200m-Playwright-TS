
import { test, expect } from '@playwright/test';
import { openRolePage, getRoleUrl, type UserRole } from './rbac.helpers';

const roles: UserRole[] = ['admin', 'partner', 'user'];

test.describe('RBAC - Create Permissions', () => {
  for (const role of roles) {
    test(`${role.toUpperCase()} - Create button permission`, async ({ browser }) => {
      const { page, close } = await openRolePage(
        browser, role, getRoleUrl(role)
      );

      try {
        const buttonName = process.env.RBAC_CREATE_BUTTON || 'Create';
        const expected = process.env[`RBAC_${role.toUpperCase()}_CAN_CREATE`];

        test.skip(
          !['true', 'false'].includes(expected || ''),
          'Configure create permission for this role'
        );

        const button = page.getByRole('button', {
          name: new RegExp(buttonName, 'i')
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
