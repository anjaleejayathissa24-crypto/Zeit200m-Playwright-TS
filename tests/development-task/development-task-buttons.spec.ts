
import { test, expect } from '../../src/fixtures/auth.fixture';
import { DevelopmentTaskPage } from '../../src/pages/DevelopmentTaskPage';

test.describe('Development Tasks - Button Tests', () => {
  let developmentTask: DevelopmentTaskPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    developmentTask = new DevelopmentTaskPage(authenticatedPage);
    await developmentTask.open();
    await developmentTask.waitForPage();
  });

  test('DT_BTN_001 - Switch to Table view', async () => {
    await developmentTask.switchToTableView();

    await expect(developmentTask.tableViewButton).toBeVisible();
    await expect(developmentTask.assignedTasksHeading).toBeVisible();
  });

  test('DT_BTN_002 - Switch to By Assignee view', async () => {
    await developmentTask.switchToAssigneeView();

    await expect(developmentTask.assignedTasksHeading).toBeVisible();
    await expect(developmentTask.assigneeViewButton).toBeVisible();
  });

  test('DT_BTN_003 - Switch between both views', async () => {
    await developmentTask.switchToAssigneeView();
    await developmentTask.switchToTableView();

    await expect(developmentTask.tableViewButton).toBeVisible();
  });

  test('DT_BTN_004 - Open Add Domain interaction', async ({
    authenticatedPage
  }) => {
    await developmentTask.clickAddDomain();

    await authenticatedPage.waitForTimeout(1000);

    console.log(
      'URL AFTER ADD DOMAIN:',
      authenticatedPage.url()
    );

    console.log(
      'VISIBLE DIALOGS:',
      await authenticatedPage.getByRole('dialog').count()
    );

    console.log(
      'VISIBLE HEADINGS:',
      await authenticatedPage.locator('h1,h2,h3').allTextContents()
    );

    console.log(
      'VISIBLE INPUTS:',
      await developmentTask.getInputs()
    );

    await authenticatedPage.screenshot({
      path: 'test-results/development-task-add-domain.png',
      fullPage: true
    });

    // Close the interaction without submitting or creating a domain.
    await authenticatedPage.keyboard.press('Escape');
  });

  test('DT_BTN_005 - Clear filters interaction', async () => {
    await developmentTask.clearAllFilters();

    await expect(developmentTask.availableDomainsHeading).toBeVisible();
    await expect(developmentTask.assignedTasksHeading).toBeVisible();
  });

  test('DT_BTN_006 - Verify sorting controls', async ({
    authenticatedPage
  }) => {
    const headers = authenticatedPage.locator('table thead th');
    const headerCount = await headers.count();

    console.log('Table header count:', headerCount);
    console.log('Table headers:', await headers.allTextContents());

    expect(headerCount).toBeGreaterThan(0);

    // Click the first sortable-looking header, if available.
    const sortableHeader = headers.filter({
      hasText: /domain/i
    }).first();

    if (await sortableHeader.count()) {
      await sortableHeader.click();
      await expect(developmentTask.assignedTasksHeading).toBeVisible();
    }
  });

});
