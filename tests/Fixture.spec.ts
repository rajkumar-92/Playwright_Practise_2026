import { customtest1,expect } from "../utils_ts/Fixture";
customtest1('Client App Login',async({authenticatedPage,createOrder,testDataForOrder})=>{
const page=authenticatedPage;
console.log('createOrder',createOrder);
console.log('Product:',testDataForOrder.productName);
await expect(page.getByText(testDataForOrder.productName)).toBeVisible();

    })
