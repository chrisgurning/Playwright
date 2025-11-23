import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');
});

test.describe('search admin by username', () => {
  test('search admin as john_wick1', async ({ page }) => {
    const usernameInput = page.locator('[class="oxd-input oxd-input--active"]').last();
    const btnSearch = page.getByRole('button', { name: 'Search' });
    const tableRow = page.locator('[class="oxd-table-card"] [role="cell"]').nth(1);

    await usernameInput.fill('john_wick1');
    await btnSearch.click();

    // validasi
    // await tableRow.waitFor({ state: 'visible' });
    await page.waitForSelector('[class="oxd-table-card"]');
    await expect(tableRow).toHaveText('john_wick1');
  });

  test('search admin as john_wick9614', async ({ page }) => {
    const usernameInput = page.locator('[class="oxd-input oxd-input--active"]').last();
    const btnSearch = page.getByRole('button', { name: 'Search' });
    const tableRow = page.locator('[class="oxd-table-card"] [role="cell"]').nth(1);

    await usernameInput.fill('john_wick9614');
    await btnSearch.click();

    // validasi
    // await tableRow.waitFor({ state: 'visible' });
    await page.waitForSelector('[class="oxd-table-card"]');
    await expect(tableRow).toHaveText('john_wick9614');
  });
});
