import {test,expect} from '@playwright/test'
import {routes} from '../src/locales.js'
async function checkImage(image) {
  await image.scrollIntoViewIfNeeded()
  await expect.poll(()=>image.evaluate(img=>img.complete && img.naturalWidth>0 && img.naturalHeight>0)).toBe(true)
  await image.evaluate(img=>img.decode())
}

for(const [lang,route] of Object.entries(routes)){
  for(const width of [1366,390])test(lang+' '+width,async({page})=>{
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.setViewportSize({width,height:860})
    await page.goto('/'+lang+'/',{waitUntil:'domcontentloaded'})
    const el=sel=>page.locator(sel)
    await expect(el('.job-overview')).toHaveCount(10)
    await expect(el('#cases details')).toHaveCount(4)
    await expect(el('.reading a')).toHaveCount(3)
    await expect(el('.cert-item')).toHaveCount(20)
    await el('.preview').click()
    await checkImage(el('.paper img'))
    await page.keyboard.press('Escape')
    await el('.interview').click()
    await page.keyboard.press('ArrowRight')
    await expect(el('.slides h2')).toContainText('950')
    await page.keyboard.press('Escape')
    await el('.quick a').click()
    await expect(page).toHaveURL(new RegExp('/'+lang+'/'+route+'/$'))
    await el('.choices button').last().click()
    await expect(el('.places a')).toHaveCount(3)
    await checkImage(el('.earth img'))
    await el('.match textarea').fill('Azure IAM FinOps Rust')
    await el('.match button').first().click()
    await expect(el('.proof').first()).toBeVisible()
    await expect(el('.match [role=status]')).toContainText('Rust')
    await expect(el('.match a[download]')).toHaveAttribute('href',/^data:text/)
    await checkImage(el('.contact-strip img'))
    const issues=await page.evaluate(()=>[...document.querySelectorAll('.block,.block a,.block button,.quick a,.quick button,.hero h2,.contact-strip img,.matrix bdi')].filter(e=>{
      const r=e.getBoundingClientRect()
      return r.left< -1||r.right>innerWidth+1
    }).map(e=>e.className))
    expect(issues).toEqual([])
    await el('.places a').first().click()
    await expect(el('#job-7 .job-description')).toBeVisible()
    await el(width===390?'.chat-icon':'.assistant-launcher').click()
    await el('.assistant-panel input').fill('AWS certifications')
    await page.keyboard.press('Enter')
    await expect(el('.assistant-answer')).toContainText('AWS')
    await expect(el('.jump a').first()).toBeVisible()
    expect(errors).toEqual([])
  })
}

test('interactive cloud, full screen and downloads',async({page,browserName})=>{
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.goto('/fr/',{waitUntil:'domcontentloaded'})
  const cloud=page.locator('.space')
  await cloud.hover({position:{x:80,y:110}})
  await expect(cloud).toHaveAttribute('style',/--pitch/)
  await page.locator('.interview').click()
  await page.locator('.slides button').first().click()
  await expect(page.locator('.slides button').first()).toHaveText('Quitter le plein écran')
  if(browserName==='chromium') expect(await page.evaluate(()=>!!document.fullscreenElement)).toBe(true)
  await page.locator('.slides button').first().click()
  await page.keyboard.press('Escape')
  await expect(page.locator('.slides')).not.toBeVisible()
  await page.goto('/fr/recruteurs/',{waitUntil:'domcontentloaded'})
  const input=page.locator('.match textarea')
  await input.fill('IAM FinOps Kubernetes')
  await page.locator('.match button').first().click()
  for(const [selector,extension] of [['.match a[download]','.txt'],['.contact-strip a[download]','.vcf']]){
    const [download]=await Promise.all([page.waitForEvent('download'),page.locator(selector).first().click()])
    expect(download.suggestedFilename(),browserName).toContain(extension)
    expect(await download.failure()).toBeNull()
  }
})
