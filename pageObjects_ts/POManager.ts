import {Page} from '@playwright/test';
import { LoginPage } from './LoginPage';
import { DashBoardPage } from './DashBoardPage';
import { CartPage } from "./CartPage";
import { OrdersReviewPage } from "./OrdersReviewPage";
import { OrderHistoryPage } from "./OrderHistoryPage";

export class POManager{
loginPage:LoginPage;
dashBoardPage:DashBoardPage;
cartPage:CartPage;
ordersReviewPage:OrdersReviewPage;
orderHistoryPage:OrderHistoryPage;
page:Page;
constructor(page:Page){
this.page=page;
this.loginPage=new LoginPage(this.page);
this.dashBoardPage=new DashBoardPage(this.page);
this.cartPage=new CartPage(this.page);
this.ordersReviewPage=new OrdersReviewPage(this.page);
this.orderHistoryPage=new OrderHistoryPage(this.page);
}

getLoginPage()
{
    return this.loginPage;
}

getCartPage()
{
    return this.cartPage;
}

getDashboardPage()
{
    return this.dashBoardPage;
}
getOrdersHistoryPage()
{
    return this.orderHistoryPage;
}

getOrdersReviewPage()
{
    return this.ordersReviewPage;
}

}