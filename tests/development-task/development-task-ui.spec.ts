
import { test, expect } from '../../src/fixtures/auth.fixture';
import { DevelopmentTaskPage } from '../../src/pages/DevelopmentTaskPage';

test.describe('Development Tasks - UI Tests', () => {
  let developmentTask: DevelopmentTaskPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    developmentTask = new DevelopmentTaskPage(authenticatedPage);
    await developmentTask.open();
    await developmentTask.waitForPage();
  });

  test('DT_UI_001 - Verify page URL and title', async ({
    authenticatedPage
  }) => {
    await expect(authenticatedPage).toHaveURL(/development-task/);
    await expect(authenticatedPage).toHaveTitle(/.+/);
  });

  test('DT_UI_002 - Verify Available Domains section', async () => {
    await expect(developmentTask.availableDomainsHeading).toBeVisible();
  });

  test('DT_UI_003 - Verify Assigned Tasks section', async () => {
    await expect(developmentTask.assignedTasksHeading).toBeVisible();
  });

  test('DT_UI_004 - Verify dashboard summary cards', async () => {
    const bodyText = await developmentTask.getBodyText();

    for (const label of [
      'TOTAL DOMAINS',
      'UNASSIGNED TASKS',
      'IN PROGRESS',
      'COMPLETED'
    ]) {
      expect(bodyText.toUpperCase()).toContain(label);
    }
  });

  test('DT_UI_005 - Verify Available Domains search', async () => {
    await expect(developmentTask.availableDomainsSearch).toBeVisible();
  });

  test('DT_UI_006 - Verify Add Domain button', async () => {
    await expect(developmentTask.addDomainButton).toBeVisible();
    await expect(developmentTask.addDomainButton).toBeEnabled();
  });

  test('DT_UI_007 - Verify Assigned Tasks search', async () => {
    await expect(developmentTask.assignedTasksSearch).toBeVisible();
  });

  test('DT_UI_008 - Verify Table and By Assignee view buttons', async () => {
    await expect(developmentTask.tableViewButton).toBeVisible();
    await expect(developmentTask.assigneeViewButton).toBeVisible();
  });

  test('DT_UI_009 - Verify task filter controls', async () => {
    const bodyText = await developmentTask.getBodyText();

    for (const label of [
      'DEVELOPMENT',
      'HOSTING',
      'CREATED DATE'
    ]) {
      expect(bodyText.toUpperCase()).toContain(label);
    }
  });

  test('DT_UI_010 - Verify page has no application crash message', async () => {
    const bodyText = await developmentTask.getBodyText();

    expect(bodyText).not.toMatch(/application error|internal server error/i);
  });
});
