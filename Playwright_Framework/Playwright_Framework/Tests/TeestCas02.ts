import{test,expect, Locator} from "@playwright/test"
import { Login } from "../pages/Login"
import { LandingPage } from "../pages/LandingPage"
import { readJsonSync } from "../Utilis/Dataprovider"
//import { SendResultEmail } from "../Utilis/SendResultEmail"

test("TC02_PortalSmoke_@smoke",async({page})=>{
const obj=new Login(page)
const obj1=new LandingPage(page)
const tdata=await readJsonSync('TestData.json')  
//URL
await page.goto(tdata.url,{waitUntil:'networkidle'})
//login as system
await obj.enterusername(tdata.systemuser)
await obj.enteruserpwd(tdata.password)
await obj.clicksubmit()
// await page.getByTitle('Enter your user name here').fill("system");
// await page.getByTitle('Enter your password here').fill("manager");
// await page.getByRole('button', { name: 'Log In' }).click();
//login confirmation 
await page.waitForTimeout(5000)
await expect(obj.ReturntoHomepage).toBeVisible()
await expect(obj.LogOutfromInform).toBeVisible()
//change password
await obj1.userfilter(tdata.username)
//await page.waitForTimeout(5000)
await obj1.changepwd(tdata.password)
 page.on('dialog',async dialog=>{
console.log(`Dialog:${dialog.message()}`)
await dialog.accept()})
//await page.waitForTimeout(10000)
await obj1.activateuser()
await obj1.logout()
//await SendResultEmail()
})