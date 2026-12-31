import { Page, Locator, expect } from '@playwright/test'
export class OrdersReviewPage {
    page: Page;
    emailId: Locator;
    country: Locator;
    dropDown: Locator;
    submit: Locator;
    orderConfirmationText: Locator;
    orderId: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailId = page.locator('div label');
        this.country = page.locator('[placeholder="Select Country"]')
        this.dropDown = page.locator('div .ta-results');
        this.submit = page.locator('.action__submit');
        this.orderConfirmationText = page.locator(".hero-primary");
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");

    }
    async searchAndSelectCountry(countryCode: string, countryName: string) {

        await this.country.pressSequentially(countryCode);
        await this.dropDown.waitFor();
        const optionsCount = await this.dropDown.locator("button").count();

        for (let i = 0; i < optionsCount; i++) {
            let text: any;
            text = await this.dropDown.locator('button').nth(i).textContent();
            if (text.trim() === countryName) {
                await this.dropDown.locator('button').nth(i).click();
                break;
            }

        }
    }
    async VerifyEmailId(email: string) {
        await expect(this.emailId).toHaveText(email);
    }
    async submitAndGetOrder() {
        await this.submit.click();
        await expect(this.orderConfirmationText).toHaveText(" Thankyou for the order. ");
        return await this.orderId.first().textContent();

    }   
}