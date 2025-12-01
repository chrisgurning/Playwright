import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    await page.goto('https://www.ebay.com/');
    await page.getByRole('button', { name: 'Shop by category' }).click();
    await page.getByRole('link', { name: 'Cell Phones, Smart Watches &' }).click();
    await page.getByRole('link', { name: 'Cell Phones & Smartphones', exact: true }).click();
    await page.getByRole('button', { name: 'Filter' }).click();
    await page.waitForTimeout(500);
    await page.getByRole('button', { name: 'Price' }).scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: 'Price' }).click();
    await page.getByRole('radio', { name: /^Under/ }).check();
    await page.getByRole('radio', { name: /^IDR.*to IDR/ }).check();
    await page.getByRole('button', { name: 'Item location' }).click();
    await page.getByRole('radio', { name: 'US Only' }).check();
    await page.getByRole('button', { name: 'Condition' }).click();
    await page.getByRole('checkbox', { name: /^New/ }).check();
    await page.getByRole('button', { name: 'Apply Filters' }).click();
    await page.getByRole('button', { name: 'filters applied' }).click();

    // Verifikasi Condition
    await expect(
    page.getByText(/^Condition:\s*New/i)
    ).toBeVisible();

    // Verifikasi Price
    await expect(
    page.getByText(/^Price:\s*(Under|\$.*to\s*\$)/i)
    ).toBeVisible();

    // Verifikasi Item location
    await expect(
    page.getByText(/^Item location:\s*US Only/i)
    ).toBeVisible();
});