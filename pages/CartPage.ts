import { Page, Locator } from '@playwright/test';

export class CartPage {

    readonly page: Page;
    readonly checkoutButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.checkoutButton = page.getByRole('button', {
            name: 'Checkout',
            exact: true
        });

    }

    verifyProductInCart(productName: string) {

        return this.page.getByText(productName, {
            exact: true
        });

    }

    async proceedToCheckout() {

        await this.checkoutButton.click();

    }

}