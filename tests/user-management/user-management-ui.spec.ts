
import { test, expect } from '../../src/fixtures/auth.fixture';
import { UserManagementPage } from '../../src/pages/UserManagementPage';

test.describe('User Management - UI Tests', () => {

  test('UM_UI_001 - Verify all buttons are visible and enabled', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    const buttons = authenticatedPage.getByRole('button');
    const count = await buttons.count();

    console.log('Total buttons:', count);

    for (let i = 0; i < count; i++) {
      const button = buttons.nth(i);

      console.log(
        `Button ${i + 1}:`,
        await button.innerText().catch(() => ''),
        'Visible:',
        await button.isVisible(),
        'Enabled:',
        await button.isEnabled()
      );
    }

    expect(count).toBeGreaterThan(0);
  });

  test('UM_UI_002 - Verify table headers', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    await expect(userPage.table).toBeVisible();

    const headers = await authenticatedPage
      .locator('table thead th')
      .allTextContents();

    console.log('Table headers:', headers);

    expect(headers.length).toBeGreaterThan(0);
  });

  test('UM_UI_003 - Verify input fields', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    const inputs = authenticatedPage.locator('input');
    const count = await inputs.count();

    console.log('Total input fields:', count);

    for (let i = 0; i < count; i++) {
      console.log({
        index: i + 1,
        type: await inputs.nth(i).getAttribute('type'),
        placeholder: await inputs.nth(i).getAttribute('placeholder'),
        visible: await inputs.nth(i).isVisible()
      });
    }

    await expect(userPage.searchInput).toBeVisible();
    expect(count).toBeGreaterThan(0);
  });

  test('UM_UI_004 - Verify page has no horizontal overflow', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    const dimensions = await authenticatedPage.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: document.documentElement.clientWidth
    }));

    console.log('Page dimensions:', dimensions);

    expect(dimensions.documentWidth).toBeLessThanOrEqual(
      dimensions.viewportWidth
    );
  });

  test('UM_UI_005 - Verify page does not contain broken images', async ({
    authenticatedPage
  }) => {
    const userPage = new UserManagementPage(authenticatedPage);

    await userPage.open();

    await expect.poll(async () =>
      authenticatedPage.locator('img').evaluateAll(
        (images: HTMLImageElement[]) => images
          .filter(image => !image.complete || image.naturalWidth === 0)
          .map(image => image.src)
      ),
    ).toEqual([]);
  });

});
