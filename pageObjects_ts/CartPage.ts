import { Page, Locator, expect } from "@playwright/test";

export class CartPage {
    page: Page;
    cart: Locator;
    cartProduts: Locator;
    checkout: Locator;
    orders: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cart = page.locator('[routerlink*="cart"]');
        this.orders = page.locator('[routerlink*="myorders"]');
        this.cartProduts = page.locator('div li');
        this.checkout = page.locator('text=Checkout');

    }
    async verifyProductIsDisplayed(productName: string) {
        await this.cartProduts.first().waitFor();
        const bool = await this.getproductLocator(productName).isVisible();
        expect(bool).toBeTruthy();

    }

    getproductLocator(productname: string) {
        return this.page.locator("h3:has-text('" + productname + "')")
    }
    async Checkout() {
        await this.checkout.click()
    }
}