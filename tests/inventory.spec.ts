import { expect, test } from '@playwright/test';

test('Each inventory item name should initialize with "Sauce Labs" text', async ({ page }) => {
    test.fail();

    await test.step('Login', async () => {
        await page.goto('https://www.saucedemo.com/');

        await page.getByTestId('username').fill('standard_user');
        await page.getByTestId('password').fill('secret_sauce');
        await page.getByTestId('login-button').click();
    })

    await test.step('Inventory item name assertion', async () => {
        const arrayOfItemNames = await page.locator('.inventory_item_name').allTextContents()
        for(const item of arrayOfItemNames ){
            expect(item.slice(0, 10)).toBe('Sauce Labs');
        }
    })
})