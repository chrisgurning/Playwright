import { test, expect } from '@playwright/test';

test.use({
  storageState: '/Users/guminga/Documents/QA/Playwright/tests/playwright/.auth/user.json'
});

const randomUsername = `john_wick${Math.floor(Math.random() * 10000)}`

test('create Admin', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByText('-- Select --').first().click();
  await page.getByRole('option', { name: 'Admin' }).click();
  await page.locator('div').filter({ hasText: /^-- Select --$/ }).nth(2).click();
  await page.getByRole('option', { name: 'Enabled' }).click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).click();
  await page.getByRole('textbox', { name: 'Type for hints...' }).fill('John');
  await page.getByRole('option', { name: 'John Doe' }).first().click();
  await page.getByRole('textbox').nth(2).fill(randomUsername);
  await page.getByRole('textbox').nth(3).fill('1234567John');
  await page.getByRole('textbox').nth(4).fill('1234567John');
  await page.getByRole('button', { name: 'Save' }).click();
  await page.getByText('Success', { exact: true }).click();
});