import{test,expect} from '@playwright/test';

test.only('Popup Handling', async ({page}) => {

    //simple alert -> 'ok'
    //confirm alert -> 'ok' and 'cancel'
    //prompt alert -> 'textbox'
page.on('dialog', (dialog) => {
    const name = "Yogesh";
    //message() -> to get the text in the dialog box
    //type()  -> to find out the type of the alert 
    //accept() -> to press 'ok'
    //dismiss() ->  to press 'cancel'
    console.log("message is",dialog.message());
    console.log( dialog.type());
    dialog.accept(name);
    console.log("Entered name:",name);  // print here
         
});
await page.goto("https://demoqa.com/alerts");
// await page.click("//button[@id='alertButton']");
// await page.waitForTimeout(3000);
// await page.click("//button[@id='confirmButton']");
await page.waitForTimeout(5000);
await page.click("//button[@id='promtButton']");
await page.waitForTimeout(3000);

})