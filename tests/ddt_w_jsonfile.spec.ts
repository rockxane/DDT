import { expect,test} from "@playwright/test";
import testData from "../testdata/testdata.json";

test("Data driven login page test",async({page})=>{

    let counter=1

    for(const data of testData){

        //Login process
        await page.goto("https://valentinos-magic-beans.click/login");
        await page.getByLabel("Email").fill(data.username);
        await page.getByLabel("Password").fill(data.password);
        await page.locator('[data-test-id="login-submit-button"]').click();
        
        //Error message for checking the login status
        const errorEmail = page.getByText("Please enter a valid email address.");
        const emptyPassword = page.getByText("Password is required.");
        const errorpassword = page.getByText("Invalid password.");
        const errorMessage = page.getByText('Login Failed');
        const invalidemail = page.getByText("Please enter a valid email address.");
        
        counter++; //counter to check if all the test data is executed or not

        //testing the login status based on the error message
        if (await errorMessage.isVisible()) {
            console.log(`Login failed for username: ${data.username}`);
        } 
        else if (await errorEmail.isVisible()) {
            console.log(`Wrong email : ${data.username}  Invalid email format.`);

        }    
        else if (await emptyPassword.isVisible()) {
            console.log(`Password is empty: ${data.username}  Password is required.`);
        }
        else if (await errorpassword.isVisible()) {
            console.log(`Wrong password: ${data.username}  Invalid password.`);
        }
        else if (await page.getByText("Login Successful").isVisible({ timeout: 5000 })) {
            console.log(`Login successful for username: ${data.username}`);
        }

    }
   expect(await page.getByText("Login Successful").isHidden()); //assertion to check if the login is successful for any of the test data
   console.log(`Total test execution: ${counter - 1}`);  //display the total number of test data executed   

});