const { test, expect } = require("@playwright/test");

test('List of webelements practice', async({page}) =>{

    await page.goto('https://formy-project.herokuapp.com/form');

    let elements = await page.locator('//label');
    console.log(await elements.first().textContent());
    console.log(await elements.last().textContent());

    let count = await elements.count();
    console.log(count);

    for( let i = 0; i<count; i ++){
        console.log(await elements.nth(i).textContent());
        
    }
    
    let checkboxes = await page.locator("//input[@type='checkbox']").all();

    let lengths = checkboxes.length;

    console.log(lengths);
    
    for(let box of checkboxes){
        await box.check()
    }
    

})