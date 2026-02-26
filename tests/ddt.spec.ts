import { expect,test    } from "@playwright/test";
import { userInfo } from "node:os";

test("Data driven login page test",async({page})=>{

    let counter=1

    //sample test data for login page testing
    const testData=[
        {
            username:"hello@gmail.com",
            password:"test@1234"
        },
        {
            username:"test@gmail.com",
            password:"test@1234"
        },
        {
            username:"admin",
            password:"Hello@123"
        },
        {
            username: "",
            password: ""
        },
        {
            username: "<script>alert('XSS running')</script>",
            password: ""
        },
         {
            username: "' OR '1'='1",
            password: ""
        },
        {
            username: " ",
            password: " "
        },
        {
            username: "123123",
            password: "123123"
        },
        {
            username: "Hello@gmail.com",
            password: "Hello@123"                
        }
    ]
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
        else if (await page.getByRole("button", { name: "Sign Up" }).isHidden()) {
            console.log(`Login successful for username: ${data.username}`);
        }

    }
   console.log(`Total test execution: ${counter - 1}`);  //display the total number of test data executed   

});