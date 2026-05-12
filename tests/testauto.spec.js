import{test,expect} from "@playwright/test"

test("inittest",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

   page.on('dialog', async (dialog) => {
        console.log("Alert Type:" + dialog.type() + " | Message: " + dialog.message());
        
        if (dialog.type() === 'prompt') {
            await dialog.accept("Yogesh"); // Prompt-ku text fill pannum
        } else {
            await dialog.accept(); // Simple matrum Confirm-ku OK click pannum
        }
    });

    // Action 1: Simple Alert
    await page.locator("//button[text()='Simple Alert']").click();

    // Action 2: Confirmation Alert
    await page.locator("//button[text()='Confirmation Alert']").click();

    // Action 3: Prompt Alert
    await page.locator("//button[text()='Prompt Alert']").click();

    await page.locator("//input[@id='name']").fill("Yogaeswar");
    await page.locator("//input[@id='email']").fill("rayogaeswar@gmail.com");
    await page.locator("//input[@id='phone']").fill("9994419002");
    await page.locator("//textarea[@id='textarea']").fill("Madurai");
    await page.locator("//input[@id='male']").click();
    await page.locator("//input[@id='monday']").click();

    const countryselect = await page.locator("//label[@for='country']");
    await countryselect.selectOption({value:"germany"});
    const selectascox = await countryselect.locator("option:checked");
    console.log("The country is "+selectascox );
    
    
    const colour = await page.locator("//label[@for='colors']");
     await colour.selectOption({value:"blue"});
    const selectcolour = await colour.locator("option:checked");
    console.log("The country is "+selectcolour);
    
    const selectanimal = await page.locator("//label[@for='animals']");
    await selectanimal.selectOption({value:"cheetah"});
    const selectascox1 = await selectanimal.locator("option:checked");
    console.log("The country is "+ selectascox1);
    
    await page.locator("//input[@id='datepicker']").fill("25/03/2026");
    await page.locator("//input[@id='txtDate']").click("27/03/2026");
    await page.locator("//input[@id='start-date']").click("25/03/2026");
    await page.locator("//input[@id='end-date']").click("27/03/2026");
    await page.locator("//button[@class='submit-btn']").click()

    const fileInput = page.locator("//input[@id='singleFileInput']");
    await fileInput.setInputFiles("C:/Users/91956/OneDrive/Desktop/Yogi/Yogaeswar_CV.pdf");

    const MultifileInput = page.locator("//input[@id='multipleFilesInput']");
    await MultifileInput.setInputFiles(["C:/Users/91956/OneDrive/Desktop/Yogi/Yogaeswar_CV.pdf",
    "C:/Users/91956/OneDrive/Desktop/Yogi/YOGAESWAR RAJASEKAR-CV.pdf"]);
     

    await page.locator("//table[@name='BookTable']/tbody/tr[2]/td[1]");
    await page.locator("//table[@id='taskTable']/tbody/tr[2]/td[2]");

    await page.locator("//a[text()='2']")
    await page.locator("//table[@id='productTable']/tbody/tr[2]/td[2]");

    await page.locator("//input[@id='input1']").fill("Yogesh");
    await page.locator("//button[@id='btn1']");
    await page.locator("//input[@id='input2']").fill("Yogesh");
    await page.locator("//button[@id='btn2']");
    await page.locator("//input[@id='input3']").fill("Yogesh");
    await page.locator("//button[@id='btn3']");


   await page.locator("(//a[text()='Home'])[3]").click();

   await page.locator("//input[@class='wikipedia-search-input']").fill("Playwright");
   await page.keyboard.press("Enter")

   await page.locator("//button[@name='start']").click()
   await page.locator("//button[@name='stop']").click()

   await page .locator("//button[@class='dropbtn']").hover();
   await page.locator("//a[text()='Mobiles']").click();

//    const selectpoint = await page.locator("//button[@class='dropbtn']");
//    await selectpoint.selectOption({value:"//a[text()='Mobiles']"})
//    const selectedpoint =  await selectpoint.locator("option:checked").textContent();
//    console.log("the select option is"+ selectedpoint);


  await page.locator("//button[@ondblclick='myFunction1()']").dblclick();
  await page.locator("//div[@id='draggable']").dragTo(page.locator("//div[@id='droppable']"))
  const sliderHandle = page.locator("//span[contains(@class,'ui-slider-handle')]").first();

  const box = await sliderHandle.boundingBox();  
  await page.locator("//*[name()='svg']//*[name()='polygon']").click();

  await page.locator("//input[@id='comboBox']").click()
  await page.locator("//div[text()='Item 2']").click()
  await page.locator("//div[@id='mobiles']");
  await page.locator("//div[@id='mobiles']/label[text()='Samsung']");
  await page.locator("//div[@id='laptops']/a[text()='Apple']").click();
  await page.goBack();
  await page.locator("//div[@id='broken-links']/a[text()='Errorcode 408']").click();
  await page.goBack();
  

  
  
await page.waitForTimeout(5000);


   




   

 
    


    


})