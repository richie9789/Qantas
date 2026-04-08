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

  // Step 3: Fill traveller details (example values)
  // NOTE: Selectors may need adjustment after inspecting DOM
  /*

  // Step 4: Progress through quote steps (loop-safe)
  for (let i = 0; i < 5; i++) {
    if (await page.getByRole('button', { name: /continue|next/i }).isVisible()) {
      await page.getByRole('button', { name: /continue|next/i }).click();
      await page.waitForTimeout(2000);
    } else {
      break;
    }
  }

  // Step 5: Validate if redirected to Qantas Frequent Flyer login page
  const currentUrl = page.url();

  // Assertion strategy:
  // Login page usually contains "login", "frequent-flyer", or Qantas auth domain
  const isLoginRedirect = currentUrl.includes('login') || 
                          currentUrl.includes('frequent-flyer') ||
                          currentUrl.includes('qantas.com');

  console.log('Final URL:', currentUrl);

  if (isLoginRedirect) {
    console.log('User is redirected to Qantas Frequent Flyer login page');
  } else {
    console.log('No login redirect observed at this stage');
  }

  // Optional assertion (depends on expected behaviour)
  // expect(isLoginRedirect).toBeTruthy();
  */

});