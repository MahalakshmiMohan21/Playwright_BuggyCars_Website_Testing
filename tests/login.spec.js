import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/login';

test.describe('Login Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.goto();
    });


    test('TC016-Login with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('Demo21', 'Demo@123');
        await loginPage.submit_login();

        await expect(page.getByText('Profile')).toBeVisible();
    });

    test('TC017-Login with invalid password', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('Demo21', 'WrongPass');
        await loginPage.submit_login();

        await expect(page.getByText('Invalid username/password')).toBeVisible();
    });

    test('TC018-Login with invalid username', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('InvalidUser', 'Demo@123');
        await loginPage.submit_login();

        await expect(page.getByText('Invalid username/password')).toBeVisible();
    });


    test('TC019-Login with blank fields', async ({ page }) => {
        const loginPage = new LoginPage(page);

        await expect(page.getByPlaceholder('Login')).toBeEmpty();
        await expect(page.locator('input[name="password"]')).toBeEmpty();
        await loginPage.submit_login();
    });

    test('TC020-Login with special characters in username', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('test@@@', 'Test@123');
        await loginPage.submit_login();

        await expect(page.getByText('Invalid username/password')).toBeVisible();
    });


    test('TC021-Password field should be masked', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const passwordLocator = page.locator('input[name="password"]');
        await passwordLocator.fill('Test@123');
        await expect(passwordLocator).toHaveAttribute('type', 'password');
    });

    test('TC022-Forgot Password link', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const forgotLink = page.getByRole('link', { name: 'Forgot Password' });
        await expect(forgotLink).toHaveCount(0); // Fail: Link not present
    });


    test('TC023-All fields have proper placeholders', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const loginInput = page.getByPlaceholder('Login');
        const passwordInput = page.getByPlaceholder('Password');

        await expect(loginInput).toBeVisible();
        await expect(passwordInput).toBeVisible(); // This will fail if placeholder missing
    });


    test('TC024-Login using only keyboard keys', async ({ page }) => {
        await page.getByPlaceholder('Login').fill('Demo21') // focus Login
        await page.keyboard.press('Tab'); // focus Password
        await page.keyboard.type('Demo@123');
        await page.keyboard.press('Enter'); // Submit login

        await expect(page.getByRole('link', { name: 'Profile' })).toBeVisible();
    });



    test('TC025-Verify navigation to Buggy Cars Rating page after login', async ({ page }) => {
        const loginPage = new LoginPage(page);
        await this.page.goto('https://buggy.justtestit.org/register');
        await loginPage.login('Demo21', 'Demo@123');
        await loginPage.submit_login();

        await expect(page.getByRole('heading', { name: 'Register with Buggy Cars Rating' })).not.toBeVisible();
    });

});
