const{test,expect} = require("@playwright/test");
const LoginPage = require("../pages/login-page");
//convert json -> jsong string -> parse()
const loginData = JSON.parse(JSON.stringify(require("../testdata/login-credentials.json")))


for(const data of loginData){
test(`Login test ${data.username}`, async({page})=>{
    let loginPage = new LoginPage(page);

    await page.goto("https://www.saucedemo.com/");
    await loginPage.login(data.username,data.password);
})
}