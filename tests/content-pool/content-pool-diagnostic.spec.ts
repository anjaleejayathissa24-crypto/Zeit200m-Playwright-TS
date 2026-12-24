
import { test, expect } from '../../src/fixtures/auth.fixture';
import { ContentPoolPage } from '../../src/pages/ContentPoolPage';

test('CONTENT_POOL_DIAG_001 - Inspect Content Pool page', async ({
  authenticatedPage
}) => {
  const contentPool = new ContentPoolPage(authenticatedPage);

  await contentPool.open();

  console.log('CURRENT URL:', authenticatedPage.url());
  console.log('PAGE TITLE:', await authenticatedPage.title());

  console.log('HEADINGS:', await contentPool.getHeadings());
  console.log('BUTTONS:', await contentPool.getButtons());
  console.log('INPUTS:', await contentPool.getInputs());
  console.log('FILE INPUT COUNT:', await contentPool.getFileInputCount());
  console.log('TABLE HEADERS:', await contentPool.getTableHeaders());
  console.log('TABLE ROWS:', await contentPool.getTableRowCount());
  console.log('PAGE TEXT:', await contentPool.getPageText());

  await contentPool.takeScreenshot(
    'test-results/content-pool-diagnostic.png'
  );

  await contentPool.verifyPageLoaded();

  expect(authenticatedPage.url()).toContain('content-pools');
});
