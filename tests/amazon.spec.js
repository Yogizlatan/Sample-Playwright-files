import{test,expect}from'@playwright/test';
test("amazon order",async({page})=>{
    // const browser = await chromium.launch(); 
    await page.goto("https://www.amazon.in/", {waitUntil: 'networkidle'});
    const searchBox = page.locator("//input[@aria-label='Search Amazon.in']");
    await searchBox.fill("Mobile");
    const searchButton = page.locator("//input[@id='nav-search-submit-button']");
    await searchButton.click();
    
    // Wait for search results to load
    await page.waitForSelector("//div[@data-component-type='s-search-result']");
    
    // Use a more flexible approach - click on first product in results
    const firstProduct = page.locator("(//span[contains(text(),'Apple iPhone 17 256 GB: 15.93 cm (6.3″) Display with Promotion, A19 Chip, Center Stage Front Camera')])[1]").first();
    await firstProduct.click();
    const pages = page.context().pages();
    const newPage = pages[pages.length - 1];
    
    // Wait for new page to load
    // await newPage.waitForLoadState('networkidle');
    
    const addToCartButton = newPage.locator("(//input[@id='add-to-cart-button'])[2]");
    await addToCartButton.click();
    const productAdded = await page.locator("//h1[@class='a-size-medium-plus a-color-base sw-atc-text a-text-bold']").allInnerTexts();
    console.log(productAdded);
    
    
    await page.screenshot({path:'screenshots/amazonorder.png'});


})