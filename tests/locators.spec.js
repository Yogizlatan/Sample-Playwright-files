//Locators
//in general locators -> id,class,xpath,css
//in built locators
//1. getByTestId()
//2. getByText()
//3. getByPlaceholder()
//4. getByAltText()
//5. getByLabel()
//6. getByTitle()
//7. getByRole()

//1. id

import{test,expect}from'@playwright/test';
test("locating elements",async({page})=>{
    await page.goto("https://www.amazon.in/");
    const searchBox = page.locator('input#twotabsearchtextbox');
    await searchBox.fill("iphone");
    await searchBox.press("Enter");
})