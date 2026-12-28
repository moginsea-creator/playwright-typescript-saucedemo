import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';

import { InventoryPage } from '../../pages/InventoryPage';

import { CartPage } from '../../pages/CartPage';

import { CheckoutPage } from '../../pages/CheckoutPage';

import { users, checkoutDetails } from '../../test-data/users';


test('C1 - Standard user completes the shopping and checkout journey', async ({ page }) => {

    // Initialize Page Objects

    const loginPage = new LoginPage(page);

    const inventoryPage = new InventoryPage(page);

    const cartPage = new CartPage(page);

    const checkoutPage = new CheckoutPage(page);


    // Step 1: Navigate to SauceDemo

    await loginPage.navigate();


    // Step 2: Login with standard user

    await loginPage.login(
        users.standard.username,
        users.standard.password
    );

    await expect(page).toHaveURL(/inventory.html/);


    // Step 3: Add products to cart

    await inventoryPage.addProductToCart('Sauce Labs Backpack');

await inventoryPage.addProductToCart('Sauce Labs Bike Light');


    // Step 4: Verify cart badge

    await expect(inventoryPage.cartBadge).toHaveText('2');


    // Step 5: Open cart

    await inventoryPage.openCart();

    await expect(page).toHaveURL(/cart.html/);


    // Step 6: Verify products in cart

    await expect(
        await cartPage.verifyProductInCart('Sauce Labs Backpack')
    ).toBeVisible();

    await expect(
        await cartPage.verifyProductInCart('Sauce Labs Bike Light')
    ).toBeVisible();


    // Step 7: Proceed to checkout

    await cartPage.proceedToCheckout();

    await expect(page).toHaveURL(/checkout-step-one.html/);


    // Step 8: Enter checkout information

    await checkoutPage.enterCheckoutInformation(
        checkoutDetails.firstName,
        checkoutDetails.lastName,
        checkoutDetails.postalCode
    );


    // Step 9: Continue to order overview

    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two.html/);


    // Step 10: Verify order subtotal and total

    await expect(checkoutPage.subtotalLabel).toHaveText(
        'Item total: $39.98'
    );

    await expect(checkoutPage.totalLabel).toHaveText(
        'Total: $43.18'
    );


    // Step 11: Finish order

    await checkoutPage.finishOrder();


    // Step 12: Verify successful order confirmation

    await expect(checkoutPage.completeHeader).toHaveText(
        'Thank you for your order!'
    );

    await expect(page).toHaveURL(/checkout-complete.html/);

});
//npx playwright test tests/saucedemo/c1-standard-user.spec.ts --headed --project=chromium