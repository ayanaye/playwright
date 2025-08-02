const { test, expect } = require("@playwright/test");
const { log } = require("console");

test('page methods practice', async ({page}) => {

    await page.goto("https://www.google.com/")
    

    await page.goto("https://example.com/")
    await page.waitForTimeout(2000);

    await page.goBack({ timeout:4000, waitUntil: "networkidle"});


    await page.goForward();
    await page.waitForTimeout(1000);
    await page.reload();

    await page.waitForTimeout(1000);

    let title = await page.title();
    console.log("Current title: "+ title);

    let currentUrl = await page.url();
    console.log("Current URL: "+currentUrl)

    await page.waitForURL("https://example.com/")
    await expect(page).toHaveTitle("Example Domain");
    
    
})