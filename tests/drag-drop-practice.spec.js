const{test,expect} = require("@playwright/test");

test('Drag and Drop practice', async({page})=>{

    await page.goto("https://demos.telerik.com/kendo-ui/dragdrop/area");

    await page.locator("#draggable").dragTo(page.locator(".test1"));

   await expect (await page.locator(".test1")).toHaveText("You did great!");

})