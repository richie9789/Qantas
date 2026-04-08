const {test, expect} = require('@playwright/test');

test('First Playwright test', async ({page})=> 
{
   await page.goto("https://rahulshettyacademy.com/locatorspractice/");
   console.log(await page.title());

});

test('Page', async ({page})=>

{
   await page.goto("https://google.com.au");
   console.log(await page.title());
   await expect(page).toHaveTitle("Google");


})
