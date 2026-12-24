
import { test, expect } from '../../src/fixtures/auth.fixture';
import {
  hasTestCredentials,
  expectFeatureHeading,
  featureRoutes
} from '../support';

test.describe('Group Management - positive', () => {
  test.skip(
    !hasTestCredentials || !featureRoutes.groupManagement,
    'Set credentials and GROUP_MANAGEMENT_ROUTE to run this feature test.'
  );

  test('renders Group Management controls and the create form', async ({
    authenticatedPage,
    authCredentials,
    pages
  }) => {
    if (
      !(await expectFeatureHeading(
        authenticatedPage,
        featureRoutes.groupManagement,
        /group management/i,
        authCredentials
      ))
    ) return;

    const groupManagementPage = pages.groupManagement;

    await expect(groupManagementPage.heading()).toBeVisible();
    await expect(groupManagementPage.searchBar.locator).toBeVisible();
    await expect(groupManagementPage.searchBar.locator).toHaveAttribute(
      'placeholder',
      'Search groups...'
    );
    await expect(groupManagementPage.createButton()).toBeVisible();

    const matchingGroups = groupManagementPage.groupItems();

    // Wait for the group list to load.
    await expect(matchingGroups.first()).toBeVisible();

    // Verify search with a value that should not match any group.
    await groupManagementPage.searchBar.locator.fill(
      `__playwright_missing_${Date.now()}__`
    );

    await expect(matchingGroups).toHaveCount(0);

    // Clear search and verify that groups return.
    await groupManagementPage.clearSearchButton().click();

    await expect(groupManagementPage.searchBar.locator).toHaveValue('');

    await expect.poll(async () => {
      return matchingGroups.count();
    }).toBeGreaterThan(0);

    // Verify group privileges dialog.
    const firstGroup = matchingGroups.first();

    await expect(firstGroup).toBeVisible();

    await firstGroup.getByRole('button', {
      name: /view privileges/i
    }).click();

    const privilegesDialog = groupManagementPage.createDialog();

    await expect(privilegesDialog).toBeVisible();
    await expect(
      privilegesDialog.getByRole('heading', { name: /privileges/i })
    ).toBeVisible();

    await authenticatedPage.keyboard.press('Escape');
    await expect(privilegesDialog).toBeHidden();

    // Verify group members dialog.
    await firstGroup.getByRole('button', {
      name: /members of/i
    }).click();

    const membersDialog = groupManagementPage.createDialog();

    await expect(membersDialog).toBeVisible();
    await expect(
      membersDialog.getByRole('heading', { name: /members/i })
    ).toBeVisible();

    await authenticatedPage.keyboard.press('Escape');
    await expect(membersDialog).toBeHidden();

    // Verify Groups and Privileges tabs.
    const groupsTab = groupManagementPage.groupsTab();
    const privilegesTab = groupManagementPage.privilegesTab();

    await expect(groupsTab).toHaveAttribute('aria-selected', 'true');

    await privilegesTab.click();
    await expect(privilegesTab).toHaveAttribute('aria-selected', 'true');

    await groupsTab.click();
    await expect(groupsTab).toHaveAttribute('aria-selected', 'true');

    // Verify Table and Cards view options.
    const viewOptions = groupManagementPage.viewOptions();

    await viewOptions.getByRole('radio', { name: 'Table' }).click();

    await expect(
      viewOptions.getByRole('radio', { name: 'Table' })
    ).toBeChecked();

    await expect(authenticatedPage.getByRole('table')).toBeVisible();

    await viewOptions.getByRole('radio', { name: 'Cards' }).click();

    await expect(
      viewOptions.getByRole('radio', { name: 'Cards' })
    ).toBeChecked();

    // Verify Create Group form.
    await groupManagementPage.createButton().click();

    const dialog = groupManagementPage.createDialog();

    await expect(dialog).toBeVisible();

    await expect(
      dialog.getByRole('heading', { name: 'Group details' })
    ).toBeVisible();

    await expect(
      dialog.getByRole('heading', { name: 'Settings' })
    ).toBeVisible();

    await expect(
      dialog.getByRole('heading', { name: 'Privileges' })
    ).toBeVisible();

    const groupName = dialog.getByLabel(/group name/i);

    await expect(groupName).toBeVisible();
    await expect(dialog.getByLabel(/description/i)).toBeVisible();

    await expect(
      dialog.getByRole('checkbox', { name: /require mfa/i })
    ).toBeVisible();

    await expect(
      dialog.getByRole('checkbox', { name: /partner group/i })
    ).toBeVisible();

    await expect(
      dialog.getByText('Group Name *', { exact: true })
    ).toBeVisible();

    await expect(
      dialog.getByRole('button', { name: 'Create', exact: true })
    ).toBeVisible();

    await expect(
      dialog.getByRole('button', { name: 'Cancel', exact: true })
    ).toBeVisible();

    await expect(
      dialog.getByRole('button', { name: 'Close dialog' })
    ).toBeVisible();

    // Verify the group list is still available.
    await expect(matchingGroups.first()).toBeVisible();
  });
});
