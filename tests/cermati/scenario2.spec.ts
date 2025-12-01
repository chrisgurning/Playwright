import { test, expect } from '@playwright/test';

test('Scenario 2 - Search MacBook with category and verify first result', async ({ page }) => {
    await page.goto('https://www.ebay.com/');
    await page.getByRole('combobox', { name: 'Search for anything' }).click();
    await page.getByRole('combobox', { name: 'Search for anything' }).fill('Macbook');

    await page.getByLabel(/select a category for search/i)
            .selectOption({ label: 'Computers/Tablets & Networking' });

    await page.getByRole('button', { name: /^search$/i }).click();

    await expect(
        page.getByText(/results for macbook/i)
    ).toBeVisible();

    await expect(page.getByText('Selected categoryComputers/')).toBeVisible();

    const firstItem = page.getByRole('link', {
        name: /macbook/i
    }).first();

    await expect(firstItem).toBeVisible();
    await expect(firstItem).toContainText(/macbook/i);

});