import { test, expect } from '../../src/fixtures/auth.fixture';
import type { Dialog, Page } from '@playwright/test';
import { hasTestCredentials, expectFeatureHeading, featureRoutes } from '../support';

async function deleteGroupIfPresent(page: Page, name: string): Promise<void> {
  const search = page.getByPlaceholder('Search groups...');
  await search.fill(name);
  const group = page.getByRole('main').getByRole('listitem').filter({ hasText: name });
  if (!(await group.count())) return;

  let acceptNativeDialog: Promise<void> | undefined;
  const nativeDialogHandler = (dialog: Dialog) => {
    acceptNativeDialog = dialog.accept();
  };
  page.on('dialog', nativeDialogHandler);
  try {
    await group.getByRole('button', { name: /delete/i }).click();
  } finally {
    page.off('dialog', nativeDialogHandler);
  }
  if (acceptNativeDialog) await acceptNativeDialog;

  const confirmationDialog = page.getByRole('dialog', { name: 'Delete Group' });
  await expect(confirmationDialog).toBeVisible();
  const transferMembers = confirmationDialog.getByRole('button', { name: /transfer members to/i });
  if (await transferMembers.isVisible()) {
    await transferMembers.click();
    const targetGroup = page.getByRole('option').filter({ hasNotText: name }).first();
    await expect(targetGroup).toBeVisible();
    await targetGroup.click();
    await confirmationDialog.getByRole('button', { name: 'Transfer & Delete', exact: true }).click();
  } else {
    await confirmationDialog.getByRole('button', { name: 'Delete', exact: true }).click();
  }
  await expect(group).toHaveCount(0);
}

test.describe('Group Management - CRUD', () => {
  test.skip(!hasTestCredentials || !featureRoutes.groupManagement, 'Set credentials and GROUP_MANAGEMENT_ROUTE to run this feature test.');
  test('creates, edits, and deletes an isolated group', async ({ authenticatedPage, authCredentials, pages }, testInfo) => {
    if (!(await expectFeatureHeading(
      authenticatedPage,
      featureRoutes.groupManagement,
      /group management/i,
      authCredentials,
    ))) return;

    const groupManagementPage = pages.groupManagement;
    const groupName = `Playwright Group ${Date.now()} ${testInfo.workerIndex}`;
    const editedGroupName = `${groupName} Updated`;
    let cleanupNeeded = false;

    try {
      await groupManagementPage.createButton().click();
      const createDialog = groupManagementPage.createDialog();
      await createDialog.getByLabel(/group name/i).fill(groupName);
      await createDialog.getByLabel(/description/i).fill('Temporary group created by the Playwright CRUD test.');
      const mfaCheckbox = createDialog.getByRole('checkbox', { name: /require mfa/i });
      await createDialog.getByText('Require MFA', { exact: true }).click();
      await expect(mfaCheckbox).toBeChecked();
      const partnerCheckbox = createDialog.getByRole('checkbox', { name: /partner group/i });
      await createDialog.getByText('Partner group', { exact: true }).click();
      await expect(partnerCheckbox).toBeChecked();
      cleanupNeeded = true;
      await createDialog.getByRole('button', { name: 'Create', exact: true }).click();

      const group = groupManagementPage.groupItem(groupName);
      await expect(group).toBeVisible({ timeout: 15_000 });
      await group.getByRole('button', { name: /edit/i }).click();

      const editDialog = groupManagementPage.createDialog();
      await expect(editDialog).toBeVisible();
      await editDialog.getByLabel(/group name/i).fill(editedGroupName);
      await editDialog.getByLabel(/description/i).fill('Updated by the Playwright CRUD test.');
      await expect(editDialog.getByRole('checkbox', { name: /require mfa/i })).toBeChecked();
      await expect(editDialog.getByRole('checkbox', { name: /partner group/i })).toBeChecked();
      await editDialog.getByRole('button', { name: /save|update/i }).click();

      await expect(groupManagementPage.groupItem(editedGroupName))
        .toBeVisible({ timeout: 15_000 });
      await deleteGroupIfPresent(authenticatedPage, editedGroupName);
      cleanupNeeded = false;
    } finally {
      if (cleanupNeeded) {
        await authenticatedPage.keyboard.press('Escape');
        await deleteGroupIfPresent(authenticatedPage, editedGroupName);
        await deleteGroupIfPresent(authenticatedPage, groupName);
      }
    }
  });
});
