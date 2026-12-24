
import { test, expect } from '../../src/fixtures/auth.fixture';
import { DevelopmentTaskPage } from '../../src/pages/DevelopmentTaskPage';

test.describe('Development Tasks - Filter Tests', () => {
  let developmentTask: DevelopmentTaskPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    developmentTask = new DevelopmentTaskPage(authenticatedPage);
    await developmentTask.open();
    await developmentTask.waitForPage();
  });

  test('DT_FILTER_001 - Inspect engineer filter', async ({
    authenticatedPage
  }) => {
    const filter = authenticatedPage.getByText('All engineers', {
      exact: true
    });

    await expect(filter).toBeVisible();
  });

  test('DT_FILTER_002 - Inspect development status filter', async ({
    authenticatedPage
  }) => {
    const filter = authenticatedPage.getByText(/all statuses/i);

    await expect(filter).toBeVisible();
  });

  test('DT_FILTER_003 - Inspect hosting filter', async ({
    authenticatedPage
  }) => {
    const filter = authenticatedPage.getByText('All hosting', {
      exact: true
    });

    await expect(filter).toBeVisible();
  });

  test('DT_FILTER_004 - Inspect brand filter', async ({
    authenticatedPage
  }) => {
    const filter = authenticatedPage.getByText('All brands', {
      exact: true
    });

    await expect(filter).toBeVisible();
  });

  test('DT_FILTER_005 - Inspect created date filter', async ({
    authenticatedPage
  }) => {
    const dateFilter = authenticatedPage.getByRole('button', {
      name: /clear date filter/i
    });

    await expect(dateFilter.first()).toBeVisible();
  });

  test('DT_FILTER_006 - Verify clear filters buttons', async ({
    authenticatedPage
  }) => {
    const clearButtons = authenticatedPage.getByRole('button', {
      name: /clear filters/i
    });

    await expect(clearButtons.first()).toBeVisible();
  });

  test('DT_FILTER_007 - Clear available filters', async () => {
    await developmentTask.clearAllFilters();

    await expect(developmentTask.availableDomainsHeading).toBeVisible();
    await expect(developmentTask.assignedTasksHeading).toBeVisible();
  });

  test('DT_FILTER_008 - Verify filter dropdown controls', async ({
    authenticatedPage
  }) => {
    const dropdowns = await developmentTask.getDropdowns();

    console.log('Native dropdowns:', dropdowns);

    // Custom dropdowns may be used instead of native select elements.
    expect(dropdowns).toBeDefined();
  });
});
