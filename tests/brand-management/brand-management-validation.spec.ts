
import { test, expect } from '../../src/fixtures/auth.fixture';
import { BrandManagementPage } from '../../src/pages/BrandManagementPage';
import { brandManagementData } from '../../test-data/brand-management-data';

test.describe('Brand Management - validation', () => {

  test('BM_VAL_001 - Verify brand name input accepts valid text', async ({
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

  test('BM_VAL_002 - Verify maximum length handling', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();
    await brand.clickCreate();

    await brand.enterBrandName(
      brandManagementData.longBrandName
    );

    const maxLength = await brand.brandNameInput.getAttribute(
      'maxlength'
    );

    if (maxLength !== null) {
      expect(
        Number(maxLength)
      ).toBeGreaterThan(0);
    }
  });

  test('BM_VAL_003 - Verify brand name is retained while editing', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();
    await brand.clickCreate();

    const name = brandManagementData.validBrandNames[1];

    await brand.enterBrandName(name);

    await expect(brand.brandNameInput).toHaveValue(name);
  });

  test('BM_VAL_004 - Verify cancel button closes the form', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();
    await brand.clickCreate();

    await brand.cancelCreate();

    await expect(brand.dialog).not.toBeVisible();
  });

  test('BM_VAL_005 - Verify search input accepts text', async ({
    authenticatedPage
  }) => {
    const brand = new BrandManagementPage(authenticatedPage);

    await brand.open();

    await brand.searchBrand(
      brandManagementData.searchBrand
    );

    await expect(brand.searchInput).toHaveValue(
      brandManagementData.searchBrand
    );
  });

});
