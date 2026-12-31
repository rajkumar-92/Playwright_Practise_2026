import { test, expect } from '@playwright/test'
import { customTest } from '../utils_ts/test-base';
import { POManager } from '../pageObjects_ts/POManager';


test('Browser context PW test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://www.google.com/');


})
test('Browser context PW test2', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.screenshot({ path: 'raj.png' });
    await page.locator('#userEmail').fill('masadapu.rajkumar47@gmail.com');
    await page.locator('#userPassword').fill('Raj@B082775');
    await page.locator('[name="login"]').click();
    await page.waitForLoadState('networkidle')
    const products = page.locator('.card-body')
    const count = await products.count()
    for (let i = 0; i < count; i++) {
        if (await products.nth(i).locator('b').textContent() === 'ZARA COAT 3') {
            await products.nth(i).locator("text=Add To Cart").click()
            break
        }
    }
    await page.locator("[routerlink*='cart']").click()
    await page.locator('div li').first().waitFor()
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible()
    expect(bool).toBeTruthy()
    await page.locator('text=Checkout').click()
    await page.waitForLoadState('networkidle')
    await page.locator('[placeholder*="Country"]').pressSequentially('ind')
    const dropdown = page.locator('.ta-results')
    await dropdown.waitFor()
    let optionscount = await dropdown.locator('button').count()
    for (let i = 0; i < optionscount; i++) {
        var text = await dropdown.locator('button').nth(i).textContent()
        if (text?.trim() === 'India') {
            await dropdown.locator('button').nth(i).click()
            break
        }

    }
    await expect(page.locator(".user__name [type='text']").first()).toHaveText('masadapu.rajkumar47@gmail.com')
    await page.locator('.action__submit').click()
    await expect(page.locator('.hero-primary')).toHaveText('Thankyou for the order.')
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent()
    console.log(orderId)
    await page.locator('button[routerlink*="myorders"]').click()
    await page.locator('tbody').waitFor()
    const rowws = page.locator('tbody tr')
    for (let i = 0; i < await rowws.count(); i++) {
        const rowOrderId = await rowws.nth(i).locator('th').textContent()
        if (rowOrderId && orderId?.includes(rowOrderId)) {
            await rowws.nth(i).locator('button').first().click()
            break
        }
    }
    const orderDetails = await page.locator('div .col-text').textContent()
    expect(orderDetails && orderId?.includes(orderDetails)).toBeTruthy();

})