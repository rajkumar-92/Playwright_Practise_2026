import {test,expect} from '@playwright/test';
import { customTest } from '../utils_ts/test-base';
import { POManager } from '../pageObjects_ts/POManager';
import dataset from '../utils_ts/placeorderTestData.json';
for (const data of dataset){
test.only(`@Web Client App Login for ${data.productName}`,async({page})=>{
const pOManager =  new POManager(page);
const loginPage=pOManager.getLoginPage();
await loginPage.goTo();
await loginPage.validLogin(data.username,data.password);

const dashBoardPage=pOManager.getDashboardPage();
await dashBoardPage.searchAndAddToCart(data.productName);
await dashBoardPage.navigateToCart();

const cartPage= pOManager.getCartPage();
await cartPage.verifyProductIsDisplayed(data.productName);
await cartPage.Checkout();

const ordersReviewPage=pOManager.getOrdersReviewPage();
await ordersReviewPage.searchAndSelectCountry('ind','India');

    let orderId:any=await ordersReviewPage.submitAndGetOrder();
   console.log(orderId);
   await dashBoardPage.navigateToOrders();


   const ordersHistoryPage = pOManager.getOrdersHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
})
}
customTest('Client App Login',async({page,testDataForOrder})=>{
    const pOManager=new POManager(page);
    const loginPage=pOManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(testDataForOrder.userName,testDataForOrder.password);
    const dashboardPage=pOManager.getDashboardPage();
    await dashboardPage.searchAndAddToCart(testDataForOrder.productName);
    await dashboardPage.navigateToCart();

    const cartPage=pOManager.getCartPage();
    await cartPage.verifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.Checkout();

    

})

