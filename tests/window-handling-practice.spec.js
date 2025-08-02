const{test} = require("@playwright/test")
const Utils = require("./utils")

// test('Switch window practice', async({page}) =>{

//     await page.goto('https://the-internet.herokuapp.com/windows');

//     const newPagePromise = page.context().waitForEvent('page');

//     await page.getByText('Click Here').click()

//     let newPage = await newPagePromise;

//     await newPage.waitForLoadState('domcontentloaded')

//     console.log(await newPage.locator("//h3").textContent());

//     let firstWindow = await page.getByText('Opening a new window').textContent();
//     console.log(firstWindow);

// })


test('Handing multiple windows', async ({page}) =>{

    await page.goto('https://www.hyrtutorials.com/p/window-handles-practice.html');

    const [newPage] = await Promise.all([
    page.context().waitForEvent('page'),
    page.locator('#newWindowsBtn').click()
    
])
let pages = await newPage.context().pages() //pages() method will return all the windows which is opened under same same context

for(let page of pages){
    console.log(await page.title());
    console.log(await page.url());
    
}
})

// test('Switch window with util method', async({page}) =>{
//     await page.goto('https://www.hyrtutorials.com/p/window-handles-practice.html');

//     let newPage = await Utils.switchWindowByTitle(page, "#newWindowBtn", "XPath Practice - H Y R Tutorials");

//     console.log(await newPage.title());
//     console.log(await newPage.url());
    
    
// })