const {test, expect} = require("@playwright/test");

// test('Alert practice', async ({page}) =>{

//     await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

//     page.on('dialog', dialog => console.log(dialog.message()));

//     page.on('dialog', dialog => dialog.accept("playwright test!"));
//     await page.waitForTimeout(2000);


    
//     await page.getByText('Click for JS Prompt').click();// by default it dimiss alert

//     await expect(page.locator("#result")).toHaveText("You entered: playwright test")
// })