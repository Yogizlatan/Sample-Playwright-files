import{test,expect}from'@playwright/test';
test("yahoo search",async({page})=>{
    await page.goto("https://in.search.yahoo.com/");
    const trending = page.locator("(//span[text()='Trending now']/ancestor::div[@id='web']/descendant::ul[@aria-label='carousel']//a)[8]");
    const trendingtext = await trending.allInnerTexts();
    console.log(trendingtext);
    await page.waitForTimeout(3000);

})
