import{test, chromium} from '@playwright/test';
test('Handling windows', async() => {
  //  test.setTimeout(120000); // Increase timeout to 120 seconds
   const browser = await chromium.launch({headless:false}); // headless:false to see the browser
   const context = await browser.newContext();
   const page = await context.newPage();

   await page.goto('https://www.amazon.in/');
   await page.fill("//input[@aria-label='Search Amazon.in']","Mobile");
   await page.keyboard.press('Enter');

   const [newTab] = await Promise.all([

     context.waitForEvent('page'),
     page.click("(//div[@data-cy='title-recipe'])[1]")
   ])

   await newTab.waitForLoadState();
   await newTab.click("(//input[@id='add-to-cart-button'])[2]");

   const tabs = await context.pages();

   const youtube = tabs[1];
})
