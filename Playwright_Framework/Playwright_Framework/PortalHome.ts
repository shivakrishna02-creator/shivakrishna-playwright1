import { test, Page, expect, Locator } from "@playwright/test"
import { LandingPage } from "./LandingPage"
import { readJsonSync } from "../Utilis/Dataprovider"
const tdata= readJsonSync('TestData.json')
export class portalhomepage {    
    //locatros    
    private readonly page: Page
    private readonly AdministerTrial: Locator
    private readonly RightsManagement: Locator
    private readonly addnewrightsgroup: Locator
    private readonly rightsgrpname: Locator
    private readonly portalright1: Locator
    private readonly portalright2: Locator
    private readonly portalright3: Locator
    private readonly portalright4: Locator
    private readonly portalright5: Locator
    private readonly submitbtn_rg: Locator
    private readonly portalhomepage: Locator
    private readonly usergroup: Locator
    private readonly groupdropdown: Locator
    private readonly selectgrpname: Locator
    private readonly usegrpsubmitbtn: Locator
    private readonly portaladmintab:Locator
    public readonly portalwelcometxt:Locator
    private readonly sectab:Locator
    private readonly addsectxtbx:Locator
    private readonly tabs:Locator
    private readonly newtab:Locator
    private readonly checksponsortab:Locator
    private readonly description:Locator
    private readonly tabsubmit:Locator
    private readonly editsec:Locator
    private readonly edittab1:Locator
    private readonly update_sec_name:Locator
    private readonly update_sec_desc:Locator
    private readonly update_sec_submit:Locator
    private readonly update_tab_name:Locator
    private readonly update_tab_desc:Locator
    private readonly update_tab_submit:Locator
    private readonly upload_documents_tab:Locator
    private readonly upload_documents_title:Locator
    private readonly upload_documents_ref:Locator
    private readonly upload_documents_des:Locator
    private readonly upload_documents_tab_dropdwn:Locator
    private readonly upload_documents_sec_dropdwn:Locator
    private readonly upload_documents_file1:Locator
    private readonly upload_documents_file2:Locator
    private readonly upload_documents_file3:Locator
    private readonly upload_documents_submit:Locator
    private readonly upload_documents_table:Locator
    





    //constructor 
    constructor(page: Page) {
        this.page = page
        this.AdministerTrial = page.getByTitle('ControlPanel').contentFrame().getByRole('link', { name: 'Admin' })
        this.RightsManagement = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Bar"]').contentFrame().getByRole('link', { name: 'Rights' })
        this.addnewrightsgroup = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="ContextPanel"]').contentFrame().locator('#admincmd_addrightsgroup_id')
        //this.rightsgrpname = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('[id="13100"]')
        this.rightsgrpname = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('//input[@pfobj="pfObj1"]')
        this.portalright1 = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('//td[normalize-space()="Add/Edit Tabs"]/preceding-sibling::td//input[@type="checkbox"]')
        //this.portalright1 = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('[id="22237_0"]')
        this.portalright2 = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('//td[normalize-space()="Add/Edit Sections"]/preceding-sibling::td//input[@type="checkbox"]')
        this.portalright3 = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('//td[normalize-space()="Upload/Update Documents"]/preceding-sibling::td//input[@type="checkbox"]')
        this.portalright4 = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('//td[normalize-space()="Update Homepage"]/preceding-sibling::td//input[@type="checkbox"]')        
        this.portalright5 = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().locator('//td[normalize-space()="Update Company Logo"]/preceding-sibling::td//input[@type="checkbox"]')
        this.submitbtn_rg = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="ContextPanel"]').contentFrame().locator('#submit_button_id')
        this.portalhomepage = page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('#maincontentdiv div').filter({ hasText: 'Welcome to the Portal' })
        this.usergroup = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Title"]').contentFrame().getByRole('link', { name: 'Group' })
        this.groupdropdown = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().getByRole('row', { name: '2. Rights Group', exact: true }).getByRole('button')
        this.selectgrpname = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="Body"]').contentFrame().getByRole('row', { name: '2. Rights Group', exact: true }).getByRole('textbox')
        this.usegrpsubmitbtn = page.getByTitle('C', { exact: true }).contentFrame().locator('frame[name="ContextPanel"]').contentFrame().locator('#submit_button_id')
        this.portaladmintab=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().getByRole('cell', { name: 'Admin' })
        this.portalwelcometxt=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('#maincontentdiv div').filter({ hasText: 'Welcome to the Portal' })
        this.sectab=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('[id="2"]').getByText('Sections')
        this.editsec=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('[id="6"]').getByText('Sections')
        this.edittab1=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('[id="5"]').getByText('Tabs')
        this.addsectxtbx=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().getByRole('textbox', { name: 'Add Section:' })
        this.tabs=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('[id="1"]').getByText('Tabs')
        this.newtab=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().getByRole('textbox', { name: 'New Tab:' })
        this.checksponsortab=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('#checkbox_sponsor')
        this.description=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().getByRole('textbox', { name: 'Description:' })
        this.tabsubmit=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().getByRole('button', { name: 'Submit' })
        this.update_sec_name=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('//input[@id="new_section_input"]')
        this.update_sec_desc=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('//textarea[@id="section_description_text"]')
        this.update_sec_submit=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('//input[@id="section_input_button"]')
        this.update_tab_name=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('//input[@id="new_tab_input"]')
        this.update_tab_desc=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('//textarea[@id="section_description_text"]')
        this.update_tab_submit=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('//input[@id="tab_submit"]')
        this.upload_documents_tab=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().getByText('Upload Documents')
        this.upload_documents_title=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().getByRole('textbox', { name: 'Title:' })
        this.upload_documents_ref=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().getByRole('textbox', { name: 'Ref Name:' })
        this.upload_documents_des=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('#document_description_text')
        this.upload_documents_tab_dropdwn=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('//select[@id="list_of_tabs"]')
        this.upload_documents_sec_dropdwn=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('//select[@id="list_of_sections"]')
        this.upload_documents_file1=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('#file1')
        this.upload_documents_file2=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('#file2')
        this.upload_documents_file3=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('#file3')
        this.upload_documents_submit=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().getByRole('button', { name: 'Submit' })
        this.upload_documents_table=page.getByTitle('C', { exact: true }).contentFrame().getByTitle('C', { exact: true }).contentFrame().locator('table.tableDisplay')


    }
    async createrightsgrp(rhtgrpname: string) {
        await this.AdministerTrial.click()
        await this.RightsManagement.click()
        await this.addnewrightsgroup.click()
        await this.rightsgrpname.clear()
        await this.rightsgrpname.fill(rhtgrpname)
        await this.portalright1.check()
        await this.portalright2.check()
        await this.portalright3.check()
        await this.portalright4.check()
        await this.portalright5.check()
        await this.submitbtn_rg.click()


    }
    async assignrightsgrp(rhtgrpname: string) {
        await this.usergroup.click()
        await this.groupdropdown.click()
        await this.selectgrpname.fill(rhtgrpname)
        await this.usegrpsubmitbtn.click()
    }
    async portaladmntab()
    {
        await this.portaladmintab.click()
        
    }
    async addsec(secname:string)
    {
        await this.sectab.click()
        await this.addsectxtbx.fill(secname)
        await this.description.fill(secname)
        await this.tabsubmit.click()
    }
    async edictsec()
    {
        this.editsec.click()
    }
    async edittab()
    {
        this.edittab1.click()
    }
// async getCellBySectionName(secname: string) {
//   await this.page.waitForTimeout(5000)
//   for (const frame of this.page.frames()) {
//     if (await frame.locator('#edit_section_table').count() > 0) {
//       const row = frame.locator('#edit_section_table tr', {
//         has: frame.locator('td:first-child', { hasText: secname })
//       }).first();

//       await expect(row).toBeVisible();

//       return row.locator('td:first-child');
//     }
//   }
//   throw new Error('Table not found in any frame');
// }

async getCellBySectionName(secname: string) {
  const frame = this.page
    .getByTitle('C', { exact: true })
    .contentFrame()
    .getByTitle('C', { exact: true })
    .contentFrame();

  // wait for table to load
  await expect(frame.locator('#edit_section_table')).toBeVisible();

  const cell = frame.locator('#edit_section_table td:first-child', {
    hasText: secname
  }).first()

  await expect(cell).toBeVisible();

  return cell;
}


async EditSectionName(secname: string) {
  await this.page.waitForTimeout(5000)
  for (const frame of this.page.frames()) {
    if (await frame.locator('#edit_section_table').count() > 0) {
      
      const row = frame.locator('#edit_section_table tr', {
        has: frame.locator('td:first-child', { hasText: secname })
      }).first();

      await expect(row).toBeVisible();

      await row.locator('input[value="Edit"]').click();
      return;
    }
  }

  throw new Error('Table not found in any frame');
}
async update_sec(secname: string){
  
  await this.update_sec_name.click()
  await this.update_sec_name.fill(`${secname}_updated`)
  await this.update_sec_desc.fill(`${secname}_updated`)
  await this.update_sec_submit.click()   

}

    async addtab(tabname:string)
    {
        await this.tabs.click()
        await this.newtab.click()
        await this.newtab.fill(tabname)
        await this.checksponsortab.check()
        await this.description.click()
        await this.description.fill(tabname)
        await this.tabsubmit.click()
    }

async update_tab(tabname: string){

  await this.update_tab_name.click()
  await this.update_tab_name.fill(`${tabname}_update`)
  await this.update_tab_desc.fill(`${tabname}_updated`)
  await this.update_tab_submit.click()  

}

async upload_doc(title: string)
{
  await this.upload_documents_tab.click()
  await this.upload_documents_title.fill(title)
  await this.upload_documents_ref.fill(title)
  await this.upload_documents_des.fill(title)
  await this.upload_documents_file1.setInputFiles('CD_dco.pdf')
  await this.upload_documents_file2.setInputFiles('Oracle.png')
  await this.upload_documents_file3.setInputFiles('PatchInfo.docx')
  await this.upload_documents_submit.click()
}

async upload_confirmation()
{
  const headers=await this.upload_documents_table.locator('tr:first-child td').allTextContents()
  const rows=await this.upload_documents_table.locator('tr').all()
  let data: any[]=[]

  for(let i=1;i<rows.length;i++)
  {
    const cells=await rows[i].locator('td').allTextContents()
        let rowObj: any = {}
    headers.forEach((header, index) => {
      rowObj[header.trim()] = cells[index]?.trim()
    })
    data.push(rowObj)
  }
 return data
}


}
