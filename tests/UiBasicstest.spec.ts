import { test, expect } from '@playwright/test';

test('@Web Browser Context-Validating Error login', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  // page.route('**/*.{jpg,png,jpeg}',route=> route.abort());
  const userName = page.locator('#username');
  const signIn = page.locator("#signInBtn");
  const cardTitles = page.locator(".card-body a");
  page.on('request', request => console.log(request.url()));
  page.on('response', response => console.log(response.url(), response.status()));
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await page.title());
  //css 
  await userName.fill("rahulshetty");
  await page.locator("[type='password']").fill("Learning@830$3mK2");
  await signIn.click();
  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText('Incorrect');
  //type - fill
  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await signIn.click();
  console.log(await cardTitles.first().textContent());
  console.log(await cardTitles.nth(1).textContent());
  const allTitles = await cardTitles.allTextContents();

  console.log(allTitles);

});

test('@Web UI Controls', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const userName = page.locator('#username');
  const passWord = page.locator('#password');
  const signIn = page.locator('#signInBtn');
  const documentLink = page.locator("[href*='documents-request']");
  const dropDown = page.locator('select.form-control');
  await dropDown.selectOption('consult');
  await page.locator('.radiotextsty').last().click();
  await page.locator('#okayBtn').click();
  console.log(await page.locator('.radiotextsty').last().isChecked())
  await expect(page.locator('.radiotextsty').last()).toBeChecked();
  await page.locator('#terms').click();
  await expect(page.locator('#terms')).toBeChecked();
  await page.locator('#terms').uncheck();
  expect(await page.locator('#terms').last().isChecked()).toBeFalsy();
  await expect(documentLink).toHaveAttribute('class', 'blinkingText');
})

test('@Child window handl', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  const documentLink = page.locator("[href*='documents-request']");
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    documentLink.click(),
  ]);
  const text: any = await newPage.locator('.red').textContent();
  const domain = text.split('@')[1].split(' ')[0];
  await page.locator("#username").fill(domain);
  console.log(await page.locator("#username").inputValue());
  // Bring parent tab back to the front
  //await page.bringToFront();
/*const allPages = context.pages();

console.log("Total tabs:", allPages.length);

for (const tab of allPages) {

    console.log("Title:", await tab.title());

    console.log("URL:", tab.url());

}*/


})




test.only('Handle multiple tabs', async ({ browser }) => {

    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

    const links = [
        "[href*='documents-request']",
        "[href*='hyd-qa-summit']"
    ];

    const newPages = [];

    for (const link of links) {

        const locator = page.locator(link);

        await expect(locator).toBeVisible();

        // Get URL from the link
        const href = await locator.getAttribute('href');

        if (!href) {
            throw new Error(`URL not found for ${link}`);
        }

        // Create a new tab
        const newPage = await context.newPage();

        // Open link in the new tab
        await newPage.goto(new URL(href, page.url()).href);

        newPages.push(newPage);

        console.log('Opened URL:', newPage.url());
    }

    // Print titles
    for (const childPage of newPages) {
        console.log('Title:', await childPage.title());
    }

    console.log('Total tabs:', context.pages().length);

    await context.close();
});