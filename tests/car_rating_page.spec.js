import { test, expect } from '@playwright/test';

test.describe('Buggy Cars Rating - Home Page Tests', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('https://buggy.justtestit.org/');
        await page.getByRole('textbox', { name: 'Login' }).fill('Demo12345');
        await page.locator('input[name="password"]').fill('Demo@123');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page.getByText('Hi, Demo')).toBeVisible();
    });

    test('TC026 - Verify Popular Make displays highest voted make', async ({ page }) => {
        await page.waitForLoadState('networkidle');


        const heading = page.getByText('Lamborghini', { exact: true });
        await expect(page.getByRole('heading', { name: 'Lamborghini' })).toBeVisible();
    });

    test('TC027 - Verify Popular Model displays highest voted model', async ({ page }) => {
        await page.getByRole('link', { name: 'Diablo' }).click();
        await page.waitForLoadState('networkidle');
        await page.getByRole('heading', { name: 'Diablo' }).scrollIntoViewIfNeeded();
        await expect(page.getByRole('heading', { name: 'Diablo' })).toBeVisible();
    });



    test('TC029 - Verify models of Popular Make are listed', async ({ page }) => {
        await page.getByRole('link', { name: 'Lamborghini' }).click();


        await page.waitForLoadState('networkidle');


        const heading = page.getByText('Lamborghini', { exact: true });
        await expect(heading).toBeVisible({ timeout: 10000 });


        await page.getByText('Comments').scrollIntoViewIfNeeded();
        await expect(page.getByText('Comments')).toBeVisible();

    });

    test('TC030 - Verify Popular Model details include comments', async ({ page }) => {
        await page.getByRole('link', { name: 'Diablo' }).click();
        await page.waitForLoadState('networkidle');
        await page.locator('th').filter({ hasText: 'Comment' }).scrollIntoViewIfNeeded();
        await expect(page.locator('th').filter({ hasText: 'Comment' })).toBeVisible();

    });

    test('TC031 - Verify pagination in Overall Rating section', async ({ page }) => {
        await page.locator('my-home').getByRole('link').nth(2).click();
        await page.getByText('»').click();
        await expect(page.getByText('« » page 2 of')).toBeVisible();
        await page.getByText('«').click();
        await expect(page.getByText('« » page 1 of')).toBeVisible();
    });

    test('TC032 - Verify votes are correctly displayed in Overall Rating', async ({ page }) => {
        await page.locator('my-home').getByRole('link').nth(2).click();
        const votes = await page.locator('table tbody tr td:nth-child(4)').allTextContents();
        for (const v of votes) {
            expect(Number(v)).toBeGreaterThanOrEqual(0);
        }
    });

    test('TC033 - Verify clicking model navigates to details page', async ({ page }) => {
        await page.locator('my-home').getByRole('link').nth(2).click();
        await page.getByRole('link', { name: 'Diablo', exact: true }).click();
        await page.getByRole('heading', { name: 'Diablo' }).scrollIntoViewIfNeeded();
        await expect(page.getByRole('heading', { name: 'Diablo' })).toBeVisible();
    });

    test('TC034 - Verify successful vote submission', async ({ page }) => {
        await page.locator('my-home').getByRole('link').nth(2).click();
        await page.getByRole('link', { name: '	Reventón', exact: true }).click();

        await page.getByRole('button', { name: 'Vote!' }).click();


        await page.waitForSelector('text=Thank you for your vote!', { state: 'visible' });


    });

    test('TC035 - Verify vote count updated after refresh', async ({ page }) => {
        await page.locator('my-home').getByRole('link').nth(2).click();
        await page.getByRole('link', { name: '	Reventón', exact: true }).click();
        const votesBefore = Number(await page.getByRole('heading', { name: 'Votes:' }).textContent());
        await page.getByRole('button', { name: 'Vote!' }).click();


        await page.waitForSelector('text=Thank you for your vote!', { state: 'visible' });

        const votesAfter = Number(await page.getByRole('heading', { name: 'Votes:' }).textContent());
        expect(votesAfter).toBe(votesBefore + 1);
    });

    test('TC036 - Verify voting button only for logged in users', async ({ browser }) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://buggy.justtestit.org/model/ckl2phsabijs71623vk0');
        await expect(page.getByRole('button', { name: 'Vote!' })).toBeHidden();
    });

    test('TC048 - Verify car model details open', async ({ page }) => {


        await page.locator('my-home').getByRole('link').nth(2).click();
        await page.getByRole('link', { name: 'Diablo', exact: true }).click();



        await page.waitForLoadState('networkidle', { timeout: 10000 });
        await page.getByRole('heading', { name: 'Diablo' }).scrollIntoViewIfNeeded();


        await expect(page.getByRole('heading', { name: 'Diablo' })).toBeVisible();
    });


    test('TC049 - Verify model details load <=3s', async ({ page }) => {


        const start = performance.now();
        await page.locator('my-home').getByRole('link').nth(2).click();
        await page.getByRole('link', { name: 'Diablo', exact: true }).click();
        await page.waitForLoadState('networkidle', { timeout: 10000 });
        const end = performance.now();

        const loadTime = end - start;
        console.log(`Page load time: ${loadTime} ms`);
        expect(loadTime).toBeLessThanOrEqual(3000);
    });

});
