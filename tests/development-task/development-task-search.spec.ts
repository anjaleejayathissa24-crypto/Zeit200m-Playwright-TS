
import { test, expect } from '../../src/fixtures/auth.fixture';
import { DevelopmentTaskPage } from '../../src/pages/DevelopmentTaskPage';
import { developmentTaskData } from '../../test-data/development-task-data';

test.describe('Development Tasks - Search Tests', () => {
  let developmentTask: DevelopmentTaskPage;

  test.beforeEach(async ({ authenticatedPage }) => {
    developmentTask = new DevelopmentTaskPage(authenticatedPage);
    await developmentTask.open();
    await developmentTask.waitForPage();
  });

  test('DT_SEARCH_001 - Search available domains', async () => {
    await developmentTask.searchAvailableDomains(
      developmentTaskData.search.existingDomain
    );

    await expect(developmentTask.availableDomainsSearch)
      .toHaveValue(developmentTaskData.search.existingDomain);
  });

  test('DT_SEARCH_002 - Search unavailable domain', async () => {
    await developmentTask.searchAvailableDomains(
      developmentTaskData.search.nonexistentDomain
    );

    await expect(developmentTask.availableDomainsSearch)
      .toHaveValue(developmentTaskData.search.nonexistentDomain);
  });

  test('DT_SEARCH_003 - Search assigned tasks', async () => {
    await developmentTask.searchAssignedTasks(
      developmentTaskData.search.existingTask
    );

    await expect(developmentTask.assignedTasksSearch)
      .toHaveValue(developmentTaskData.search.existingTask);
  });

  test('DT_SEARCH_004 - Search with special characters', async () => {
    await developmentTask.searchAssignedTasks(
      developmentTaskData.search.specialCharacters
    );

    await expect(developmentTask.assignedTasksSearch)
      .toHaveValue(developmentTaskData.search.specialCharacters);
  });

  test('DT_SEARCH_005 - Search with long text', async () => {
    await developmentTask.searchAvailableDomains(
      developmentTaskData.search.longSearch
    );

    await expect(developmentTask.availableDomainsSearch)
      .toHaveValue(developmentTaskData.search.longSearch);
  });

  test('DT_SEARCH_006 - Clear search fields', async () => {
    await developmentTask.searchAvailableDomains('example');
    await developmentTask.searchAssignedTasks('developer');

    await developmentTask.clearSearches();

    await expect(developmentTask.availableDomainsSearch).toHaveValue('');
    await expect(developmentTask.assignedTasksSearch).toHaveValue('');
  });
});
