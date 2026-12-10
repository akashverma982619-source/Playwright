import { test, expect } from '@playwright/test';

test('1te333st', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Log in' }).click();
});
