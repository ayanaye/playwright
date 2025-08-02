import {test, expect} from "@playwright/test";

test("Iframe Practice", async({page}) =>{

    await page.goto("https://skpatro.github.io/demo/iframes/")

    let frameOne = await page.frameLocator("#Frame1");
    await expect(frameOne.locator("#frametext")).toHaveText("I am inside Frame");

    let frameTwo = await page.frameLocator("#Frame2");

    await expect(frameTwo.getByText("Category3")).toHaveText("Category3");
})