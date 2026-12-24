
import { test, expect } from '../../src/fixtures/auth.fixture';
import { BrandManagementPage } from '../../src/pages/BrandManagementPage';
import { brandManagementData } from '../../test-data/brand-management-data';

test.describe('Brand Management - positive', () => {

  test('BM_POS_001 - Verify Brand Management page loads', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();

    await expect(brand.heading).toBeVisible();
    await expect(brand.createButton).toBeVisible();
  });

  test('BM_POS_002 - Verify create brand form opens', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();
    await brand.clickCreate();

    await expect(brand.dialog).toBeVisible();
    await expect(brand.brandNameInput).toBeVisible();
    await expect(brand.saveButton).toBeVisible();
  });

  test('BM_POS_003 - Enter a valid brand name', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();
    await brand.clickCreate();

    await brand.enterBrandName(
      brandManagementData.validBrandNames[0]
    );

    await expect(brand.brandNameInput).toHaveValue(
      brandManagementData.validBrandNames[0]
    );
  });

  test('BM_POS_004 - Cancel brand creation', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();
    await brand.clickCreate();

    await expect(brand.dialog).toBeVisible();

    await brand.cancelCreate();

    await expect(brand.dialog).not.toBeVisible();
  });

  test('BM_POS_005 - Search for a brand', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();

    await expect(brand.searchInput).toBeVisible();

    await brand.searchBrand(
      brandManagementData.searchBrand
    );

    await expect(brand.searchInput).toHaveValue(
      brandManagementData.searchBrand
    );
  });

});
