import { test, expect, request } from '@playwright/test';
import { ApiUtils } from '../utils_ts/ApiUtils';
const loginPayload = { userEmail: 'anshikaw@gmail.com', userPassword: 'Learning@830$3mK3' };
const orderPayload = { orders: [{ country: 'Cuba', productOrderedId: "6960eac0c941646b7a8b3e68" }] }
let response: any;
test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);
})

test('@API Place the order', async ({ page }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client");
    
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator('tbody').waitFor();
    const rows = page.locator('tbody tr');
    for (let i = 0; i < await rows.count(); i++) {
        let rowOrderId = await rows.nth(i).locator('th').textContent();
        if (response.orderId.includes(rowOrderId)) {
            await rows.nth(i).locator('button').first().click();
            break;
        }
    }
    const orderDetails = await page.locator('.col-text').textContent();
    expect(response.orderId.includes(orderDetails)).toBeTruthy();
})
