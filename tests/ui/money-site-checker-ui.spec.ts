import { expect, test } from '../../src/fixtures/auth.fixture';
import { MoneySiteCheckerPage } from '../../src/pages/MoneySiteCheckerPage';

test('Money Site Checker', async ({ authenticatedPage }) => {
  const checkerPage = new MoneySiteCheckerPage(authenticatedPage);

  await checkerPage.open();
  await expect(checkerPage.heading).toBeVisible();
  await expect(checkerPage.domainInput).toBeVisible();
});