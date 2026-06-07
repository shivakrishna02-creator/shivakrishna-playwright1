import{test,expect,Locator} from "@playwright/test"
import { Login } from "../pages/Login";
import { LandingPage } from "../pages/LandingPage";
import { portalhomepage } from "../pages/PortalHomepage";
import { readJsonSync } from "../Utilis/Dataprovider";

test("TC04_PortalSmoke_@smoke",async({page})=>{
  const obj=new Login(page)
  const obj1=new LandingPage(page)
  const obj2=new portalhomepage(page)
  const tdata=await readJsonSync('TestData.json')
  const rgpname=await tdata.rightsgroup
  const syname=await tdata.systemuser  
page.goto(tdata.url)
await obj.enterusername(tdata.systemuser)
await obj.enteruserpwd(tdata.password)
await obj.clicksubmit()
//log in confirmation 
await page.waitForTimeout(10000)
await expect(obj.ReturntoHomepage).toBeVisible()
await expect(obj.LogOutfromInform).toBeVisible()

//Assign rights group to user
await obj1.userfilter(tdata.username)

//assign rights group
await obj2.assignrightsgrp(tdata.rightsgroup)
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
//logout    
await obj1.logout()
  //await page.getByTitle('ControlPanel').contentFrame().getByRole('link', { name: 'Logout' }).click();

})