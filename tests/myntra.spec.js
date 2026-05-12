import{test,expect}from'@playwright/test';
test("myntra shopping",async({page})=>{
    await page.goto("https://www.myntra.com/");
    const kids = page.locator("//a[@data-group='kids']");
    await kids.click();
    const tshirt = page.locator("//a[@data-reactid='345']");
    await tshirt.click();
    await page.waitForTimeout(3000);
    const productBase = page.locator("//li[@class='product-base']");
    const productNames = await page.locator("//h3[@class='product-brand']").allTextContents();
    console.log("No of product :", +  productNames.length);
    const productPrices = await page.locator("//span[@class='product-discountedPrice']").allInnerTexts();
    console.log(productPrices);
    const totalProducts = await productPrices.map(price =>parseInt(price.replace(/[^0-9]/g, '')));
    const minPrice = Math.min(...totalProducts);
    console.log("Minimum price is:", minPrice);

    const minProductName = await page.locator("//span[@class='product-discountedPrice' and text()='" + minPrice + "']/ancestor::div[@class='product-productMetaInfo']/descendant::h3").first().textContent();
    console.log("Name of minimum priced product:", minProductName);

    const productResult = await page.locator("//li[@class='product-base']/descendant::div[@class='product-price']/descendant::span[@class='product-discountedPrice' or (text() and not(@class))]").first().textContent();
    console.log(productResult);

})