
import { test, expect } from '../../src/fixtures/auth.fixture';
import { DevelopmentTaskPage } from '../../src/pages/DevelopmentTaskPage';

test('DT_DIAG_001 - Inspect Development Tasks page', async ({
  authenticatedPage
}) => {
  const developmentTask = new DevelopmentTaskPage(authenticatedPage);

  await developmentTask.open();
  await authenticatedPage.waitForTimeout(3000);

  console.log('CURRENT URL:', authenticatedPage.url());
  console.log('PAGE TITLE:', await authenticatedPage.title());

  console.log('HEADINGS:', await developmentTask.getHeadings());
  console.log('BUTTONS:', await developmentTask.getButtons());
  console.log('INPUTS:', await developmentTask.getInputs());
  console.log('DROPDOWNS:', await developmentTask.getDropdowns());
  console.log('TABLE HEADERS:', await developmentTask.getTableHeaders());
  console.log('TABLE ROWS:', await developmentTask.getTableRows());

  console.log(
    'TABS:',
    await authenticatedPage.getByRole('tab').allTextContents()
  );

  console.log(
    'LINKS:',
    await authenticatedPage.locator('a').allTextContents()
  );

  console.log(
    'BODY TEXT:',
    await developmentTask.getBodyText()
  );

  await developmentTask.takeScreenshot(
    'test-results/development-task-diagnostic.png'
  );

  await developmentTask.waitForPage();

  expect(authenticatedPage.url()).toContain('/development-task');
});
