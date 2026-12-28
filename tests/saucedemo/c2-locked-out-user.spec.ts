import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';

import { users } from '../../test-data/users';


test('C2 - Locked out user should not be able to login', async ({ page }) => {

    // Initialize Login Page

    const loginPage = new LoginPage(page);


    // Step 1: Navigate to SauceDemo

    await loginPage.navigate();


    // Step 2: Attempt login using locked-out user

    await loginPage.login(
        users.lockedOut.username,
        users.lockedOut.password
    );


    // Step 3: Verify correct error message

    await expect(
        await loginPage.getLoginErrorMessage()
    ).toHaveText(
        'Epic sadface: Sorry, this user has been locked out.'
    );


    // Step 4: Verify user remains on login page

    await expect(page).toHaveURL(/\/$/);


    // Step 5: Verify login page is still visible

    await expect(loginPage.loginButton).toBeVisible();

});
//npx playwright test tests/saucedemo/c2-locked-out-user.spec.ts --project=chromium