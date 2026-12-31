import { Locator, Page } from '@playwright/test'
export class LoginPage {
    page: Page;
    userName: Locator;
    passWord: Locator;
    signInButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userName = page.locator('#userEmail');
        this.passWord = page.locator('#userPassword');
        this.signInButton = page.locator('[value="Login"]');
    }
    async goTo() {

        await this.page.goto('https://rahulshettyacademy.com/client/');
    }
    async validLogin(userName: string, passWord: string) {
        await this.userName.fill(userName);
        await this.passWord.fill(passWord);
        await this.signInButton.click();
        await this.page.waitForLoadState('networkidle');

    }
}
