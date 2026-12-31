import { test as base, request, expect, Page } from '@playwright/test';
import { ApiUtils } from '../utils_ts/ApiUtils';
const loginPayload = { userEmail: 'rahulshettyw@gmail.com', userPassword: 'Learning@830$3mK3' };
const orderPayload = { orders: [{ country: 'India', productOrderedId: '6960eac0c941646b7a8b3e68' }] };

//Define text fixtures
type TextFixtures = {
    authenticatedPage: Page;
    createOrder: Awaited<ReturnType<ApiUtils['createOrder']>>;
    testDataForOrder: {
        productName: string;
    };
};

//Create custom fixtures
export const customtest1 = base.extend<TextFixtures>({
    // Fixture 1: Authenticated Page
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://rahulshettyacademy.com/client');
        await page.locator('#userEmail').fill(loginPayload.userEmail);
        await page.locator('#userPassword').fill(loginPayload.userPassword);
        await page.locator("[value='Login']").click();
        await expect(page.locator('.card-body').first()).toBeVisible();
        await use(page);
        // Teardown
        await context.close();
    },
        // Fixture 2: Create Order Using API

createOrder:async({},use)=>{
    const apiContext=await request.newContext();
    try{
        const apiUtils=new ApiUtils(apiContext,loginPayload);
        const response=await apiUtils.createOrder(orderPayload);
        await use(response);
    }finally{
        await apiContext.dispose();
    }
},
// Fixture 3: Test Data
    testDataForOrder: async ({}, use) => {

        const testData = {
            productName: 'ADIDAS ORIGINAL'
        };

        await use(testData);
    }
});
export { expect };



