const {test, expect} = require("@playwright/test")

test('Locators and assertions practice', async({page}) => {

    await page.goto("https://formy-project.herokuapp.com/form");

    await page.getByPlaceholder("Enter first name").fill('Test Name');
    await page.locator('#last-name').fill('Test Lastname');

    await page.getByRole('radio', {name: 'Radio button'}).nth(0).check();
    await page.getByRole('button', {name: 'Submit'}).click();

    await expect(page.getByRole('alert')).toContainText('submitted');
    await expect(page.getByRole('alert')).toHaveText('The form was successfully submitted!');
    await expect(page).toHaveTitle("Formy");
    await expect(page).toHaveURL("https://formy-project.herokuapp.com/thanks")

})