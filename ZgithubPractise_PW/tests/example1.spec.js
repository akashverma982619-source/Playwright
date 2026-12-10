import { test, expect } from '@playwright/test';

test('t11111est', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
});