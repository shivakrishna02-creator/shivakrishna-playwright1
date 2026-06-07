import{test,expect,Locator} from "@playwright/test"
import { LandingPage } from "../pages/LandingPage";
import { portalhomepage } from "../pages/PortalHomepage";
import { readJsonSync } from "../Utilis/Dataprovider";
import { Login } from "../pages/Login";
test("TC05_PortalSmoke,@smoke",async({page})=>{
const obj=new Login(page)
const obj1=new LandingPage(page)
const obj2=new portalhomepage(page)
const tdata=await readJsonSync('TestData.json')
page.goto(tdata.url)
//login
await obj.enterusername(tdata.username)
await obj.enteruserpwd(tdata.password)
await obj.clicksubmit()
// await page.getByTitle('Enter your user name here').fill("configadmin");
// await page.getByTitle('Enter your password here').fill("manager");
// await page.getByRole('button', { name: 'Log In' }).click();
//login confiramation
await page.waitForTimeout(5000)
await expect(obj.ReturntoHomepage).toBeVisible()
await expect(obj.LogOutfromInform).toBeVisible()
//await expect(page.getByTitle('ControlPanel').contentFrame().getByRole('link', { name: 'Logout' })).toBeVisible();
//await page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().getByRole('cell', { name: 'Admin' }).click();
//portal welcome text 
await page.waitForTimeout(5000)
await obj2.portaladmntab()
//await expect(page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('#maincontentdiv div').filter({ hasText: 'Welcome to the Portal' })).toBeVisible()
await expect(obj2.portalwelcometxt).toBeVisible()
//logout
await obj1.logout()
})
