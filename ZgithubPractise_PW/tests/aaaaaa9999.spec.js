import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').click();
  await page.getByRole('link', { name: 'Log in' }).click();
await page.locator('#loginusername').click();await page.locator('#loginusername').click();
  await page.locator('#loginusername').click();
  await page.locator('#loginusername').click(Akash Verma);

});
