const {test, expect} = require("@playwright/test");

// test('Keyboard Actions', async ({page})=>{
//     await page.goto("https://www.google.com/");

//     await page.locator("//textarea[@name='q']").fill("Playwright")
//     await page.locator("//textarea[@name='q']").press("Enter");
//     await page.waitForTimeout(2000);

// })

test('Select option practice', async ({page}) => {

    await page.goto("https://the-internet.herokuapp.com/dropdown");

    await page.locator("#dropdown").selectOption('Option 1');
    await page.waitForTimeout(2000);
    await page.locator("#dropdown").selectOption({value:'2'});
    await page.waitForTimeout(2000);
})