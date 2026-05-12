import{test,expect, chromium}from'@playwright/test';
test("handling dropdown",async({page})=>{
    const browser = await chromium.launch();
    const context = await browser.newContext({
        recordVideo:{
            dir:"videos/"
        }
    });
    const page1 = await context.newPage();
    await page1.goto("https://testautomationcentral.com/demo/dropdown.html");
    const dropdown = page.locator("select");
    await dropdown.selectOption("option1");
    await dropdown.selectOption({label:"Option 2"});
    await dropdown.selectOption({index:3});
})