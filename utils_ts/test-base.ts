import {test as baseTest} from '@playwright/test';
interface TestDataForOrder{
    userName:string;
    password:string;
    productName:string;
}
export const customTest=baseTest.extend<{testDataForOrder:TestDataForOrder}>({
testDataForOrder:{

    userName : "anshikaw@gmail.com",
    password : "Learning@830$3mK3",
    productName:"ADIDAS ORIGINAL"
}

})