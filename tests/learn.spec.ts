import { test, expect } from "@playwright/test";

test('learn pw on website', async ({page}) => {
    await page.goto("https://formy-project.herokuapp.com/");

    await expect(page).toHaveURL("https://formy-project.herokuapp.com/");

    await page.getByRole('link', {name:'Autocomplete'}).click()
    await page.waitForTimeout(3000)

    await expect(page).toHaveURL('https://formy-project.herokuapp.com/autocomplete')
    await page.getByRole('textbox', { name: 'Address', exact: true }).fill('gg harjuno')

    // id -> # -> #autocomplete
    // class -> . -> .autocomplete
    // attribute -> [id="autocomplete"] atau [type="submit"]
    await page.locator('[id="autocomplete"]').fill('Sleman')
    await page.locator('#autocomplete').fill('DI Yogyakarta')

})