const { test, expect } = require("@playwright/test")

test('verify example domain page title', async({ page }) =>{
    //navigate to example.com
    await page.goto('https://example.com/');

    //assert title is exactly same as 'Example Domain'
    await expect(page).toHaveTitle('Example Domain');

});

test('Browser context test', async function ({ browser }){

    let context = await browser.newContext(); //creates new incognito window
    let page = await context.newPage(); //opens new tab

    await page.goto('https://www.google.com/');
    let title = page.title();
    console.log(title);

    await expect(page).toHaveTitle('Google');
})
