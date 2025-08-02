const{test, expect} = require("@playwright/test");

test('File Upload Practice', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/upload');

    await page.locator("#file-upload").setInputFiles("/Users/yerikyertay/Desktop/PlaywrightCourse/logo.png")
    
    await page.locator("#file-submit").click();

   await page.waitForTimeout(4000);

    await expect(page.locator("//h3")).toHaveText("File Uploaded!");


})