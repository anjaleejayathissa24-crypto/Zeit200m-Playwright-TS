
import { test, expect } from '../../src/fixtures/auth.fixture';
import { BrandManagementPage } from '../../src/pages/BrandManagementPage';
import { brandManagementData } from '../../test-data/brand-management-data';

test.describe('Brand Management - negative', () => {

  test('BM_NEG_001 - Submit brand form without a name', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();
    await brand.clickCreate();

    await brand.brandNameInput.fill('');

    await expect(brand.dialog).toBeVisible();
    await expect(brand.saveButton).toBeDisabled();
  });

  test('BM_NEG_002 - Enter whitespace as brand name', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();
    await brand.clickCreate();

    await brand.enterBrandName('   ');

    await expect(brand.dialog).toBeVisible();
    await expect(brand.saveButton).toBeDisabled();
  });

  test('BM_NEG_003 - Verify duplicate brand name handling', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();
    await brand.clickCreate();

    await brand.enterBrandName(
      brandManagementData.duplicateBrandName
    );

    await brand.saveBrand();

    await expect(brand.brandNameInput).toHaveValue(
      brandManagementData.duplicateBrandName
    );
  });

  test('BM_NEG_004 - Verify special character handling', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();
    await brand.clickCreate();

    await brand.enterBrandName('!!!@@@###');

    await expect(brand.brandNameInput).toHaveValue(
      '!!!@@@###'
    );
  });

});
