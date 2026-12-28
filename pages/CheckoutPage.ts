import { Page, Locator } from '@playwright/test';

export class CheckoutPage {

    readonly page: Page;

    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;

    readonly continueButton: Locator;
    readonly finishButton: Locator;

    readonly subtotalLabel: Locator;
    readonly totalLabel: Locator;

    readonly completeHeader: Locator;

    constructor(page: Page) {

        this.page = page;

        this.firstNameInput = page.getByRole('textbox', {
            name: 'First Name'
        });

        this.lastNameInput = page.getByRole('textbox', {
            name: 'Last Name'
        });

        this.postalCodeInput = page.getByRole('textbox', {
            name: 'Zip/Postal Code'
        });

        this.continueButton = page.getByRole('button', {
            name: 'Continue',
            exact: true
        });

        this.finishButton = page.getByRole('button', {
            name: 'Finish',
            exact: true
        });

        this.subtotalLabel = page.getByText(/Item total:/);

        this.totalLabel = page.getByText(/^Total:/);

        this.completeHeader = page.getByRole('heading', {
            name: 'Thank you for your order!'
        });

    }

    async enterCheckoutInformation(
        firstName: string,
        lastName: string,
        postalCode: string
    ) {

        await this.firstNameInput.fill(firstName);

        await this.lastNameInput.fill(lastName);

        await this.postalCodeInput.fill(postalCode);

    }

    async continueToOverview() {

        await this.continueButton.click();

    }

    async finishOrder() {

        await this.finishButton.click();

    }

}