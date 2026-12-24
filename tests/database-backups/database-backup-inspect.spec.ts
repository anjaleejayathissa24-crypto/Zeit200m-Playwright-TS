import { test } from '../../src/fixtures/auth.fixture';

test('DB_BACKUP_DIAG_001 - Inspect Database Backup page', async ({
  authenticatedPage
}) => {

  await authenticatedPage.goto('/database-backups');

  await authenticatedPage.waitForLoadState('domcontentloaded');

  console.log('CURRENT URL:', authenticatedPage.url());

  console.log('PAGE TITLE:', await authenticatedPage.title());

  console.log(
    'HEADINGS:',
    await authenticatedPage.locator('h1,h2,h3,h4')
      .allTextContents()
  );

  console.log(
    'BUTTONS:',
    await authenticatedPage.getByRole('button')
      .allTextContents()
  );

  console.log(
    'INPUTS:',
    await authenticatedPage.locator('input').evaluateAll(
      elements => elements.map(el => ({
        type: (el as HTMLInputElement).type,
        name: (el as HTMLInputElement).name,
        placeholder: (el as HTMLInputElement).placeholder
      }))
    )
  );

  console.log(
    'DROPDOWNS:',
    await authenticatedPage.locator('select').count()
  );

  console.log(
    'TABLES:',
    await authenticatedPage.locator('table').count()
  );

  console.log(
    'PAGE CONTENT:',
    await authenticatedPage.locator('body').innerText()
  );

  await authenticatedPage.screenshot({
    path: 'test-results/database-backup-inspection.png',
    fullPage: true
  });
});