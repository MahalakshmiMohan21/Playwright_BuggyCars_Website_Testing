import { test, expect } from '@playwright/test';

test.describe('Profile Page Tests', () => {

    test.beforeEach(async ({ page }) => {

        await page.goto('https://buggy.justtestit.org/');
        await page.getByRole('textbox', { name: 'Login' }).fill('Demo21');
        await page.locator('input[name="password"]').fill('Demo@123');
        await page.getByRole('button', { name: 'Login' }).click();
        await page.getByRole('link', { name: 'Profile' }).click();
    });


    test('TC038 - Verify profile details are displayed correctly', async ({ page }) => {
        await expect(page.getByRole('textbox', { name: 'First Name' })).toBeVisible();
        await expect(page.getByRole('textbox', { name: 'Last Name' })).toBeVisible();
        await expect(page.getByRole('combobox', { name: 'Gender' })).toBeVisible();
        await expect(page.getByRole('textbox', { name: 'Age' })).toBeVisible();
        await expect(page.getByRole('textbox', { name: 'Address' })).toBeVisible();
        await expect(page.getByRole('textbox', { name: 'Phone' })).toBeVisible();
        await expect(page.getByRole('textbox', { name: 'Current Password' })).toBeVisible();
        await expect(page.getByRole('textbox', { name: 'New Pasword' })).toBeVisible();
        await expect(page.getByRole('textbox', { name: 'Confirm Password' })).toBeVisible();
    });


    test('TC039 - Verify user can update First Name and Last Name', async ({ page }) => {
        await page.getByRole('textbox', { name: 'First Name' }).fill('Demoo');
        await page.getByRole('textbox', { name: 'Last Name' }).fill('DD');
        await page.getByRole('button', { name: 'Save' }).click();


        await page.waitForSelector('text=The profile has been saved', { state: 'visible' });
        
        await page.reload();
         await page.getByRole('link', { name: 'Profile' }).click();

        await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue('Demoo');
        await expect(page.getByRole('textbox', { name: 'Last Name' })).toHaveValue('DD');
    });


    test('TC040 - Verify updating Additional Info', async ({ page }) => {
        await page.getByRole('combobox', { name: 'Gender' }).fill('Female');
        await page.getByRole('textbox', { name: 'Age' }).fill('23');
        await page.getByRole('textbox', { name: 'Address' }).fill('Test St');
        await page.getByRole('textbox', { name: 'Phone' }).fill('1234567890');
        await page.getByLabel('Hobby').click();
        await page.getByLabel('Hobby').press('ArrowDown');
        await page.getByLabel('Hobby').press('Enter');


        await page.getByRole('button', { name: 'Save' }).click();

        await page.waitForSelector('text=The profile has been saved', { state: 'visible' });
        await page.reload();

        await page.getByRole('link', { name: 'Profile' }).click();


        await expect(page.getByRole('textbox', { name: 'Age' })).toHaveValue('23');
        await expect(page.getByRole('textbox', { name: 'Phone' })).toHaveValue('1234567890');
    });


    test('TC041 - Verify invalid phone number input', async ({ page }) => {
        await page.getByRole('textbox', { name: 'Phone' }).fill('abc123');

        await expect(page.getByRole('textbox', { name: 'Phone' })).toHaveValue('123');
    });


    test('TC042 - Verify invalid Age input', async ({ page }) => {
        await page.getByRole('textbox', { name: 'Age' }).fill('41sdfg');
        await page.getByRole('button', { name: 'Save' }).click();
        await page.waitForSelector('text=Unknown error', { state: 'visible' });
        // system bug here
    });


    test('TC043 - Verify phone number with less digits', async ({ page }) => {
        await page.getByRole('textbox', { name: 'Phone' }).fill('12345');
        await page.getByRole('button', { name: 'Save' }).click();
        await expect(page.getByText('must be at least 10 digits')).toBeVisible();
    });


    test('TC044 - Verify error for incorrect current password', async ({ page }) => {
        await page.getByRole('textbox', { name: 'Current Password' }).fill('Wrong123');
        await page.getByRole('textbox', { name: 'New Pasword' }).fill('New@123');
        await page.getByRole('textbox', { name: 'Confirm Password' }).fill('New@123');
        await page.getByRole('button', { name: 'Save' }).click();
        await page.waitForSelector('text=Incorrect username or password.', { state: 'visible' });
    });


    test('TC045 - Verify profile updates persist after logout/login', async ({ page }) => {
        await page.getByRole('textbox', { name: 'First Name' }).fill('DemoUpdate');
        await page.getByRole('button', { name: 'Save' }).click();
        await page.waitForSelector('text=The profile has been saved', { state: 'visible' });


        await page.getByRole('link', { name: 'Logout' }).click();


        await page.getByPlaceholder('Login').fill('Demo21');
        await page.locator('input[name="password"]').fill('Demo@123');
        await page.getByRole('button', { name: 'Login' }).click();
        await page.getByRole('link', { name: 'Profile' }).click();

        await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue('DemoUpdate');
    });

});
