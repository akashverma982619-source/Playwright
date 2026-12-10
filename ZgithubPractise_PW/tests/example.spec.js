import { test, expect } from '@playwright/test';

test('tes111t', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
});
