const {test, expect} = require("@playwright/test")

test("mouse actions practice", async ({page}) => {

    // await page.goto("https://the-internet.herokuapp.com/context_menu")
    // await page.locator('#hot-spot').click({button: 'right'});

    //await page.waitForTimeout(3000);

    // await page.goto("https://demo.guru99.com/test/simple_context_menu.html");
    // await page.locator('//button').dblclick();
    // await page.waitForTimeout(3000);

    await page.goto('https://the-internet.herokuapp.com/hovers');

    await page.getByAltText('User Avatar').nth(1).hover();
   // await page.waitForTimeout(3000);
    let userName = await page.getByText('name: user2');
    console.log(await userName.textContent());
    
    await expect(userName).toHaveText("name: user2");


})