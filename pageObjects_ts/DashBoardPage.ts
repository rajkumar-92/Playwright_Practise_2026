import { Page, Locator } from "@playwright/test";
export class DashBoardPage {
    page: Page;
    products: Locator;
    productText: Locator;
    orders: Locator;
    cart: Locator;

    constructor(page: Page) {
        this.page = page;
        this.products = page.locator('.card-body');
        this.productText = page.locator('.card-body b');
        this.orders = page.locator('button[routerlink*="myorders"]');
        this.cart = page.locator("[routerlink*='cart']");

    }
    async searchAndAddToCart(productName: string) {
        const count = await this.products.count()
        for (let i = 0; i < count; i++) {
            if (await this.products.nth(i).locator('b').textContent() === productName) {
                await this.products.nth(i).locator('text=Add To Cart').click();
                break
            }

        }

    }
    async navigateToOrders() 
    {
        await this.orders.click()
    }
    async navigateToCart() 
    {
        await this.cart.click()
    }
}