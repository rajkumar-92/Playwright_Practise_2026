import { expect, Expect, test } from "@playwright/test";

test('Client App Login', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.getByPlaceholder('email@example.com').fill('anshikaw@gmail.com');
    await page.getByPlaceholder('enter your passsword').fill('Learning@830$3mK3');
    await page.getByRole('button', { name: 'Login' }).click();
    await page.waitForLoadState('networkidle');

    await page.locator('.card-body').filter({ hasText: 'iphone 13 pro' }).getByRole('button', { name: 'Add To Cart' }).click();
    await page.getByRole("listitem").getByRole('button', { name: "Cart" }).click();

    await page.locator('div li').first().waitFor();
    await expect(page.getByText('iphone 13 pro')).toBeVisible();
    await page.getByRole('button', { name: 'Checkout' }).click();
    await page.waitForLoadState('networkidle');

    await page.getByPlaceholder('Select Country').pressSequentially('ind');
    await page.getByRole('button', { name: 'India' }).nth(1).click();
    await page.getByText('Place Order').click();

    await expect(page.getByText('Thankyou for the order.')).toBeVisible();



})