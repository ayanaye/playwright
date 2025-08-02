const {test, expect} = require("@playwright/test");

test('Locator practice', async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/login");
    await page.locator("//input[@id='username']").fill("tomsmith");
    
    await page.locator('#password').fill('test');

    
})