import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly cartIcon: Locator;
    readonly cartBadge: Locator;
    readonly productImages: Locator;
    readonly sortDropdown: Locator;
    readonly productNames: Locator;
    readonly productPrices: Locator;

    constructor(page: Page) {
        this.page = page;

        this.cartIcon = page.getByRole('button', {
            name: /^Cart/
        });

        // CSS is used because SauceDemo does not expose a test ID for the cart badge.
        this.cartBadge = page.locator('.shopping_cart_badge');

        // CSS targets product images inside inventory items.
        this.productImages = page.locator('.inventory_item img');

        // Accessible locator for the product sorting dropdown.
        this.sortDropdown = page.getByRole('combobox', {
            name: 'Sort products'
        });

        // These locators use SauceDemo's data-test attributes.
        this.productNames = page.getByTestId('inventory-item-name');
        this.productPrices = page.getByTestId('inventory-item-price');
    }

    async addProductToCart(productName: string) {
        const product = this.page
            .locator('.inventory_item')
            .filter({ hasText: productName });

        await product.getByRole('button', {
            name: 'Add to cart'
        }).click();
    }

    async openCart() {
        await this.cartIcon.click();
    }

    async getProductImageSources(): Promise<(string | null)[]> {
        return this.productImages.evaluateAll(images =>
            images.map(image =>
                (image as HTMLImageElement).getAttribute('src')
            )
        );
    }

    async sortProducts(option: string) {
        await this.sortDropdown.selectOption(option);
    }

    async getProductNames(): Promise<string[]> {
        return this.productNames.allTextContents();
    }

    async getProductPrices(): Promise<string[]> {
        return this.productPrices.allTextContents();
    }
}