import { test, expect } from '@playwright/test';

test('Login OrangeHRM to Dashboard', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('div').filter({ hasText: /^Dashboard$/ }).click();

  await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index')
  const dashboardTitle = page.locator('div').filter({ hasText: /^Dashboard$/ })
  await expect(dashboardTitle).toBeVisible()
});