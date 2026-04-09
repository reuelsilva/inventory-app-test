import { expect, test } from '@playwright/test';

test.describe('Login tests', async () => {
    test('It should log in successfully', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        const pageTitle = page.locator('.header_secondary_container > span');

        await page.getByTestId('username').fill('standard_user');
        await page.getByTestId('password').fill('secret_sauce');
        await page.getByTestId('login-button').click();

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
        await expect(pageTitle).toHaveText('Products');
    })

    test('It should try log with invalid credentials', async ({ page }) => {
        await page.goto('https://www.saucedemo.com/');
        const errorText = page.getByTestId('error');

        await page.getByTestId('username').fill('standard_user');
        await page.getByTestId('password').fill('random123');
        await page.getByTestId('login-button').click();

        await expect(errorText).toBeVisible();
    })
})