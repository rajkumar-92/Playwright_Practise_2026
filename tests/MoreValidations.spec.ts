import {test,expect} from '@playwright/test'
test('@Web popup validation',async({page})=>{
await page.goto('https://www.google.com/')
await page.goto('https://rahulshettyacademy.com/AutomationPractice/')
await page.goBack()
await page.goForward()

const radios = page.locator("input[type='radio']");
const count = await radios.count();
for (let i = 0; i < count; i++) {
const value = await radios.nth(i).getAttribute('value');
if (value === 'radio2') {
await radios.nth(i).check();
break;
}
}

const dropDown=page.locator('#dropdown-class-example')
dropDown.selectOption('Option3')

const checkboxes = page.locator("[type='checkbox']");
const lcount = await checkboxes.count();

for (let i = 0; i < lcount; i++) {
    const value = await checkboxes.nth(i).getAttribute('value');

    if (value === 'option3') {
        await checkboxes.nth(i).check();
        break;
    }
}

await page.pause()
await expect(page.locator('#displayed-text')).toBeVisible()
await page.locator('#hide-textbox').click()
await expect(page.locator('#displayed-text')).toBeHidden()
page.on('dialog', async dialog => {
    console.log(dialog.message());
  await dialog.accept();
});
await page.locator('#confirmbtn').click();
await page.locator('#mousehover').hover()
const framesPage=page.frameLocator('#courses-iframe')
await framesPage.locator("li a[href*='lifetime-access']:visible").click()
const testCheck=await framesPage.locator('.text h2').textContent()
console.log(testCheck?.split(" ")[1])


})

test.only('screenshot and visual comparison',async({page})=>{
await page.goto('https://rahulshettyacademy.com/AutomationPractice/')
await expect(page.locator('#displayed-text')).toBeVisible()
await page.locator('#displayed-text').screenshot({path:'partialscreenshot.png'})
await page.locator('#hide-textbox').click()
await page.screenshot({path:'screenshot.png'})

})