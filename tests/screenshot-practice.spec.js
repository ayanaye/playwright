const{test, expect} = require("@playwright/test")

test('Screenshot comparison', async ({page}) =>{

    await page.goto('https://playwright.dev/');
    await page.screenshot({path: 'playwright.png', fullPage: true });

    const playwrightLogo = await page.getByAltText("Playwright logo");
    await playwrightLogo.screenshot({path: "logo.png"});

    await expect(page).toHaveScreenshot('playwright.png');
    await expect(playwrightLogo).toHaveScreenshot('logo.png')
})