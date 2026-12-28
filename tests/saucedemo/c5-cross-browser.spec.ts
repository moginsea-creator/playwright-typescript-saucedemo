import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { users } from '../../test-data/users';

test('C5 - Verify SauceDemo workflow across browsers', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    console.log('Browser under test:', test.info().project.name);

    // Step 1: Navigate to SauceDemo
    await loginPage.navigate();

    // Step 2: Login with standard user
    await loginPage.login(
        users.standard.username,
        users.standard.password
    );

    // Step 3: Verify successful login
    await expect(page).toHaveURL(/inventory.html/);

    // Step 4: Verify inventory page
    await expect(inventoryPage.productNames.first()).toBeVisible();

    const productNames = await inventoryPage.getProductNames();

    console.log('Products available:', productNames);

    // Step 5: Add product to cart
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    // Step 6: Verify cart badge
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Step 7: Open cart
    await inventoryPage.openCart();

    // Step 8: Verify product is present in cart
    await expect(
        page.getByText('Sauce Labs Backpack', { exact: true })
    ).toBeVisible();

    console.log(
        `C5 completed successfully on ${test.info().project.name}`
    );
});

//npx playwright test tests/saucedemo/c5-cross-browser.spec.ts --project=chromium