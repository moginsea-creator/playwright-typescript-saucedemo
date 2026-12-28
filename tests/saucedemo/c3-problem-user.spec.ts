import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';

import { InventoryPage } from '../../pages/InventoryPage';

import { users } from '../../test-data/users';


test('C3 - Investigate problem user application behavior', async ({ page }) => {

    const loginPage = new LoginPage(page);

    const inventoryPage = new InventoryPage(page);


    // Step 1: Login using problem user

    await loginPage.navigate();

    await loginPage.login(
        users.problem.username,
        users.problem.password
    );


    // Step 2: Verify successful login

    await expect(page).toHaveURL(/inventory.html/);


    // Step 3: Investigate product images

    const imageSources = await inventoryPage.getProductImageSources();

    console.log('Product image sources:', imageSources);

    const uniqueImageSources = new Set(imageSources);

    console.log('Total product images:', imageSources.length);

    console.log('Unique image sources:', uniqueImageSources.size);


    // Step 4: Investigate product sorting

    const originalProductNames = await inventoryPage.getProductNames();

    console.log('Original product order:', originalProductNames);


    await inventoryPage.sortProducts('lohi');

    const sortedProductNames = await inventoryPage.getProductNames();

    console.log('Product order after Price Low to High:', sortedProductNames);


    // Step 5: Verify sorting behavior

    const productPrices = await page.getByTestId('inventory-item-price').allTextContents();

    const numericPrices = productPrices.map(price =>
        Number(price.replace('$', ''))
    );

    const expectedPrices = [...numericPrices].sort((a, b) => a - b);

    console.log('Displayed prices:', numericPrices);

    console.log('Expected ascending prices:', expectedPrices);

});
//npx playwright test tests/saucedemo/c3-problem-user.spec.ts --headed --project=chromium