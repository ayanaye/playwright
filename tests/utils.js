class Utils{

    static async switchWindowByTitle(page, locator, targetTitle){
    let targetPage;

    const [newPage] = await Promise.all([
        page.context().waitForEvent('page'),
        page.locator(locator).click()
    ])//waits for the events to open new page

    await newPage.waitForLoadState('domcontentloaded');//once new page is opened, waits for content to be loaded

    let pages = await newPage.context().pages();//we loop all pages
    for(let page of pages){
        let target = await page.title()
        if(target === targetTitle){//i the page title is equals to the targetTitle
            targetPage = page;//then  we assign targetPage as the page that has the targetTitle
            break;
        }
    }

    return targetPage;

    }
}
module.exports=Utils;