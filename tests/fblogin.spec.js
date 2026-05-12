import{test,expect}from'@playwright/test';
test("facebook login",async({page})=>{
    await page.goto("https://www.facebook.com/");
    const email = page.locator("//input[@name='email']");
    await email.fill("rayogaeswar@gmail.com");
    const password = page.locator("//input[@name='pass']");
    await password.fill("yogi@1996");
    const loginButton = page.locator("//span[text()='Log in']");
    await loginButton.click();
     await page.waitForTimeout(3000);
     await page.screenshot({path:'tests/screenshots/facebooklogin.png'});

})