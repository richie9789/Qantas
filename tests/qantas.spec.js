import { test, expect } from '@playwright/test';

test.only('Qantas insurance quote', async ({ page }) => {
  
  // Step 1: Navigate to Qantas Travel Insurance
  await page.goto('https://insurance.qantas.com/travel-insurance');

  // Step 2: Click "Get a quote"
  await page.locator('#singleTripKeepHTML #cmp-Input').click();
  await page.locator('#singleTripKeepHTML a').filter({ hasText: /^AUSTRALIA$/ }).click();
  await page.locator('.drop.open > .drop-screen').click();
  await page.locator('[name="tripDepartureDate"]').click();
  await page.getByLabel('Select month').selectOption('4');
  await page.getByRole('link', { name: '19' }).click();
  await page.locator('[name="tripReturnDate"]').click();
  await page.getByLabel('Select month').selectOption('7');
  await page.getByRole('link', { name: '19' }).click();
  await page.locator('[name="insuredAge"]').first().fill('30');
  await page.getByRole('button', {name : /Get a quote/i }).click();
  /*
  await page.locator('[name="getQuickQuote"]').click();
*/

  // Wait for navigation to login page
  await page.waitForURL(/login/);

  await expect(page.locator('h1')).toHaveText('Qantas Frequent Flyer Login');
  console.log(await page.title());


});