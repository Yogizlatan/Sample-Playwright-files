import{test,expect}from'@playwright/test';
test("instalogin",async({page})=>{
    await page.goto("https://www.instagram.com/accounts/login/?hl=en");
    const username = page.locator("input#_R_32d9lplkldcpbn6b5ipamH1_");
    await username.fill("yogi_1234");
    const password = page.locator("input#_R_33d9lplkldcpbn6b5ipamH1_");
    await password.fill("password123");
    const loginButton = page.locator("//span[text()='Log in']");
    await loginButton.click();
})
