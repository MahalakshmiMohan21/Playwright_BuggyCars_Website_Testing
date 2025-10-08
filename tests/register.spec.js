import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/register';
import { LoginPage } from '../pages/login';

test.describe('Registration Page', () => {

    const uniqueUsername = `Demo${Date.now()}${Math.floor(Math.random() * 1000)}`;

    test.beforeEach(async ({ page }) => {

        const register = new RegisterPage(page);
        await register.goto_Register();
    });

    test('TC001 - Verify successful registration with valid data', async ({ page }) => {
        const register = new RegisterPage(page);

        await register.register(uniqueUsername, 'Demo', 'D', 'Demo@123', 'Demo@123');
        await register.submit_register();

        await expect(page.getByText('Registration is successful')).toBeVisible();
    });



    test('TC002 - Verify error when password and confirm password don’t match', async ({ page }) => {
        const register = new RegisterPage(page);

        await register.register(uniqueUsername, 'Demo', 'D', 'Test@123', 'Wrong@1234');

        await expect(page.getByText('Passwords do not match')).toBeVisible();
    });


    test('TC003 - Verify system rejects overly long First Name and Last Name (>30 chars)', async ({ page }) => {
        const register = new RegisterPage(page);

        const longFirst = 'ABCDEFGHIJKLMNOPQRSTUVWXYZABCDEDWERTYUIOHGFDSXCVBNJHGFDSXCVBNdfvxdfcdsazxcfdesadfvcxza';
        const longLast = 'asdfghjkoiuytrewqaszxcvbnmkkjhgfrdfghbgSscxsdfgbvcxsderfgvdfgdsdcxsdfdswergvcxzawsdfdss';

        await register.register(uniqueUsername, longFirst, longLast, 'Test@123', 'Test@123');
        await register.submit_register();

        await expect(page.getByText('too long')).toBeVisible();
        // BUG: In actual app, long names are accepted (Fail)
    });

    test('TC004 - Verify system rejects numbers & symbols in First Name and Last Name', async ({ page }) => {
        const register = new RegisterPage(page);

        await register.register(uniqueUsername, 'Maha123@', 'M@#$', 'Test@123', 'Test@123');

        await expect(page.getByText('should contain only alphabets')).toBeVisible();
        // BUG: In actual app, invalid names are accepted (Fail)
    });

    test('TC005 - Verify registration fails if fields left empty', async ({ page }) => {


        await expect(page.getByLabel('Login')).toBeEmpty();
        await expect(page.getByRole('textbox', { name: 'First Name' })).toBeEmpty();
        await expect(page.getByRole('textbox', { name: 'Last Name' })).toBeEmpty();
        await expect(page.getByRole('textbox', { name: 'Password', exact: true })).toBeEmpty();
        await expect(page.getByRole('textbox', { name: 'Confirm Password' })).toBeEmpty();
        await expect(page.locator('button.btn.btn-default')).toBeDisabled();
    });


    test('TC006 - Verify error for short password (<6 characters)', async ({ page }) => {
        const register = new RegisterPage(page);

        await register.register(uniqueUsername, 'Alex', 'Lee', '123', '123');

        await register.submit_register();
        await expect(page.getByText('minimum field size of 6')).toBeVisible();
    });


    test('TC007 - Validate Registering an Account by using only Keyboard', async ({ page }) => {

        await page.keyboard.press('Tab');
        await page.keyboard.type(uniqueUsername);
        await page.keyboard.press('Tab');
        await page.keyboard.type('Demo');
        await page.keyboard.press('Tab');
        await page.keyboard.type('D');
        await page.keyboard.press('Tab');
        await page.keyboard.type('Test@123');
        await page.keyboard.press('Tab');
        await page.keyboard.type('Test@123');
        await page.keyboard.press('Enter');


        await expect(page.getByText('Registration is successful')).toBeVisible();
        // Actual: Enter key doesn’t submit form → Bug
    });



    test('TC008 - Validate placeholders for all fields', async ({ page }) => {
        await expect(page.getByPlaceholder('Login')).toBeVisible();
        await expect(page.getByPlaceholder('First Name')).toBeVisible();
        await expect(page.getByPlaceholder('Last Name')).toBeVisible();
        await expect(page.getByPlaceholder('Password')).toBeVisible();
        await expect(page.getByPlaceholder('Confirm Password')).toBeVisible();
        // BUG: Some fields might miss placeholders
    });


    test('TC009 - Validate mandatory fields are marked with * symbol', async ({ page }) => {
        await expect(page.getByText('Login *')).toBeVisible();
        await expect(page.getByText('First Name *')).toBeVisible();
        await expect(page.getByText('Last Name *')).toBeVisible();
        await expect(page.getByText('Password *')).toBeVisible();
        await expect(page.getByText('Confirm Password *')).toBeVisible();
        // BUG: Not all fields show asterisk
    });

    test('TC010 - Validate trimming of leading/trailing spaces in inputs', async ({ page }) => {
        const register = new RegisterPage(page);
        const Login = new LoginPage(page);
        const firstname = '  John  ';
        const lastname = '  Smith  ';
        await register.register(uniqueUsername, firstname, lastname, 'Test@123', 'Test@123');
        await register.submit_register();

        await expect(page.getByText('Registration is successful')).toBeVisible();
        await page.getByRole('button', { name: 'Cancel' }).click();

        await Login.login(uniqueUsername, 'Test@123');
        await page.getByRole('link', { name: 'Profile' }).click();
        await expect(page.getByRole('textbox', { name: 'First Name' })).toHaveValue('John');
        await expect(page.getByRole('textbox', { name: 'Last Name' })).toHaveValue('Smith');
        await page.close();

        // BUG: Spaces are stored → no trimming
    });


    test('TC011 - Validate password masking/toggle in Password & Confirm Password fields', async ({ page }) => {


        const passwordField = page.getByRole('textbox', { name: 'Password', exact: true });
        const confirmPasswordField = page.getByRole('textbox', { name: 'Confirm Password' });


        await passwordField.fill('Test@1234');
        await expect(passwordField).toHaveAttribute('type', 'password');

        const eyeIcon = page.locator('button[aria-label="Show password"]');
        await expect(eyeIcon).toHaveCount(0);

        await confirmPasswordField.fill('Test@1234');
        await expect(confirmPasswordField).toHaveAttribute('type', 'password');
    });


    test('TC012 - Validate Page Heading & Page URL', async ({ page }) => {


        await expect(page).toHaveURL('https://buggy.justtestit.org/register');
        await expect(page.getByRole('heading', { name: 'Register with Buggy Cars Rating' })).toBeVisible();
    });



    test('TC014 - Validate Register Account functionality in supported browsers', async ({ page }) => {
        const register = new RegisterPage(page);

        await register.register(uniqueUsername, 'Demo', 'D', 'Demo@123', 'Demo@123');
        await register.submit_register();

        await expect(page.getByText('Registration is successful')).toBeVisible();
    });


    test('TC015 - Validate registration with an already existing username', async ({ page }) => {
        const register = new RegisterPage(page);

        await register.register('Demo', 'Demo', 'D', 'Demo@123', 'Demo@123');
        await register.submit_register();

        await expect(page.getByText(' User already exists')).toBeVisible();
    });

});
