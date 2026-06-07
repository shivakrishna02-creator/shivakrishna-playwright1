import { test, expect, Locator, Page } from "@playwright/test"
//import { readJsonSync } from "../Utilis/Dataprovider"
export class LandingPage {
    private readonly page: Page
    private readonly ReturntoHomepage: Locator
    private readonly LogOutfromInform: Locator
    private readonly AdministerTrial: Locator
    private readonly UserMangement: Locator
    private readonly addanewuser: Locator
    private readonly Username: Locator
    private readonly FirstName: Locator
    //private readonly UserType
    //private readonly UserActive
    private readonly userchangepassword: Locator
    private readonly productLocale: Locator
    private readonly enUSproductlocale: Locator
    private readonly preferredstudylocale: Locator
    private readonly enUSpreferredstudylocale: Locator
    private readonly submitbutton: Locator
    private readonly filteruser: Locator
    private readonly edituser: Locator
    private readonly changepassword: Locator
    private readonly newpassword: Locator
    private readonly confirmnewpassword: Locator
    private readonly submitpwdAuth: Locator
    private readonly returnbtn: Locator
    private readonly useractivecheckbx: Locator
    private readonly RightsManagement
    private readonly addnewrightsgroup
    private readonly nextloginpwdchange

    constructor(page: Page) {
        this.page = page
        this.ReturntoHomepage = page.getByTitle('ControlPanel').contentFrame().getByRole('img', { name: 'Home' })
        this.LogOutfromInform = page.getByTitle('ControlPanel').contentFrame().getByRole('link', { name: 'Logout' })
        this.AdministerTrial = page.getByTitle('ControlPanel').contentFrame().getByRole('link', { name: 'Admin' })
        this.addanewuser = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="ContextPanel"]').contentFrame().locator('#admincmd_adduser_id')
        this.Username = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('td:has-text("User Name") + td input')
        //this.Username = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('[id="26462"]')
        //this.Username = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('[id="12168"]')
        this.FirstName = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('td:has-text("First Name")+ td input')
        //this.FirstName = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('[id="26463"]')
        //this.FirstName = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('[id="12169"]')        
        //this.userchangepassword = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('//td[@title="Submit password changes"]')
        this.userchangepassword = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('[id="26469_1"]')
        //this.userchangepassword = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('[id="12178_1"]')
        this.productLocale = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('(//span[@class="pfdroplist"]/input/following-sibling::a)[2]')
        this.enUSproductlocale = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('(//ul/li/div[text()="en-US"])')
        this.preferredstudylocale = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('(//span[@class="pfdroplist"]/input/following-sibling::a)[3]')
        this.enUSpreferredstudylocale = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('(//ul/li/div[text()="en-US"])[2]')
        this.submitbutton = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="ContextPanel"]').contentFrame().locator('#submit_button_id')
        this.UserMangement = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Bar"]').contentFrame().getByRole('link', { name: 'Users' })
        this.filteruser = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Title"]').contentFrame().getByRole('textbox', { name: 'Type search phrase and press' })
        this.edituser = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().getByRole('link', { name: 'configadmin' }).nth(1)
        this.changepassword = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="ContextPanel"]').contentFrame().locator('//span[text()="Change Password"]/parent::a')
        this.newpassword = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="PWDAuthContentPanel"]').contentFrame().locator('//td[contains(text(), "New password:")]/following-sibling::td/input')
        this.confirmnewpassword = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="PWDAuthContentPanel"]').contentFrame().locator('//td[contains(text(), "Confirm new password:")]/following-sibling::td/input')
        this.submitpwdAuth = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="PWDAuthContextPanel"]').contentFrame().locator('#submit_button_id')
        this.returnbtn = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="PWDAuthContextPanel"]').contentFrame().locator('#return_button_id')
        this.useractivecheckbx = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('//input[@type="checkbox" and @pfobj="pfObj9"]')
        this.RightsManagement=page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Bar"]').contentFrame().getByRole('link', { name: 'Rights' })
        this.addnewrightsgroup=page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="ContextPanel"]').contentFrame().locator('#admincmd_addrightsgroup_id')
        this.nextloginpwdchange=page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('tr:has-text("User must change password at next logon") input[value="0"]')
        //this.nextloginpwdchange=page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('[id="26469_1"]')
        //this.nextloginpwdchange=page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('[id="12178_1"]')
    }
    //action method
    async adduser(uname: string, fname: string) {
        await this.AdministerTrial.click()
        await this.addanewuser.click()
        await this.Username.fill(uname)
        await this.FirstName.fill(fname)
        await this.nextloginpwdchange.click()
        await this.productLocale.click()
        await this.enUSproductlocale.click()
        await this.preferredstudylocale.click()
        await this.enUSpreferredstudylocale.click()
        await this.submitbutton.click()


    }
    async userfilter(user: string) 
    {        
        await this.AdministerTrial.click()
        await this.UserMangement.click()
        await this.page.waitForTimeout(5000)
        //await this.filteruser.click()
        //await this.page.waitForTimeout(5000)
        await this.filteruser.fill(user)
        await this.page.waitForTimeout(3000)
        await this.filteruser.press('Enter') 
        await this.page.waitForTimeout(3000)       
        await this.edituser.click()
    }
    
    async changepwd(pwd: string) {
        await this.changepassword.click()
        //await this.page.waitForTimeout(5000)
        await this.newpassword.fill(pwd)
        await this.confirmnewpassword.fill(pwd)
        //await this.userchangepassword.click()
        await this.submitpwdAuth.click()
    }
    async activateuser() {
        await this.returnbtn.click()
        await this.page.waitForTimeout(5000)
        await this.useractivecheckbx.check()
        await this.submitbutton.click()
    }
    async logout() {
        await this.LogOutfromInform.click()


    }

}