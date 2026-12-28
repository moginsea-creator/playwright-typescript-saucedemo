import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { users } from '../../test-data/users';

test('C4 - Verify performance glitch user login and inventory stability', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    // Step 1: Open the application
    await loginPage.navigate();

    // Step 2: Login as performance glitch user
    await loginPage.login(
        users.performanceGlitch.username,
        users.performanceGlitch.password
    );

    // Step 3: Verify successful navigation to inventory
    await expect(page).toHaveURL(/inventory.html/);

    // Step 4: Verify inventory page is visible
    await expect(
        page.getByText('Products', { exact: true })
    ).toBeVisible();

    // Step 5: Verify product names are loaded
    await expect(inventoryPage.productNames.first()).toBeVisible();

    const productNames = await inventoryPage.getProductNames();

    console.log('Products loaded:', productNames);
    console.log('Total products:', productNames.length);

    // Step 6: Add a product to the cart
    await inventoryPage.addProductToCart('Sauce Labs Backpack');

    // Step 7: Verify cart badge
    await expect(inventoryPage.cartBadge).toHaveText('1');

    // Step 8: Open cart
    await inventoryPage.openCart();

    // Step 9: Verify the selected product appears in cart
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});

//npx playwright test tests/saucedemo/c4-performance-glitch.spec.ts --project=chromium