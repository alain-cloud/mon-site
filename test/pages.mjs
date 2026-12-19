import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { compareJob, searchProfile } from '../src/search.js'

const sitemap = await readFile('dist/sitemap.xml','utf8')
const cvPages = JSON.parse(await readFile('src/cv-pages.json','utf8'))
const langs = ['en','fr','ar']
for (const lang of langs) test(lang + ' — static page, links, CV and profile search', async () => {
  const page = await readFile('dist/' + lang + '/index.html','utf8')
  assert.doesNotMatch(page, /Spanish|Espagnol|الإسبانية|hreflang="es"|href="\/es\/"/i)
  assert.ok(!sitemap.includes('/es/'))
  assert.ok(page.includes('<title>Alaeddine Najjar | '))
  assert.ok(page.includes('class="cloud-stack"'))
  assert.ok(page.includes('class="metrics section-wrap"'))
  const url = 'https://alaeddinenajjar.com/' + lang + '/'
  assert.ok(sitemap.includes('<loc>' + url + '</loc>'))
  assert.ok(page.includes('rel="canonical" href="' + url + '"'))
  assert.ok(page.includes('lang="' + lang + '" dir="' + (lang === 'ar' ? 'rtl' : 'ltr') + '"'))
  for (const code of langs) {
    assert.ok(page.includes('hreflang="' + code + '" href="https://alaeddinenajjar.com/' + code + '/"'))
    assert.ok(page.includes('href="/' + code + '/"'))
  }
  for (const [,id] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(page.includes('id="' + id + '"'))
  const cv = '/cv/Alaeddine-Najjar-CV-' + lang.toUpperCase() + '.pdf'
  assert.ok(page.includes('href="' + cv + '"'))
  assert.equal((await readFile('dist' + cv)).toString('ascii',0,5),'%PDF-')
  const profile = JSON.parse(page.match(/id="profile">(.+?)<\/script>/)[1])
  assert.equal(profile.jobs.length,10)
  const descriptions = [...page.matchAll(/<p class="job-description">([^<]+)<\/p>/g)]
  assert.equal(descriptions.length,profile.jobs.length)
  for(const [index,job] of profile.jobs.entries()){
    assert.ok(job.text.trim(), job.company)
    assert.ok(descriptions[index][1].trim(),job.company)
  }
  const [role, savings, certs, languages] = profile.topics
  assert.ok(searchProfile(profile,role).includes(profile.jobs[0].company))
  assert.match(searchProfile(profile,savings), /950/)
  assert.ok(searchProfile(profile,certs).includes(profile.certs[0]))
  assert.equal(searchProfile(profile,languages),profile.languageText)
  assert.equal(searchProfile(profile,'xyzzy'),profile.noMatch)
  assert.equal(searchProfile(profile,'Contact'),profile.emailAddress)
  const schema = JSON.parse(page.match(/application\/ld\+json">(.+?)<\/script>/)[1])
  assert.equal(schema.inLanguage,lang)
  assert.equal(schema.mainEntity.jobTitle,profile.lead)
  assert.match(searchProfile(profile,'certificatons AWS'),/AWS/)
  assert.ok(compareJob(profile,'Terraform Azure SQL')[0].includes('Azure'))
  assert.ok(page.includes('class="pillars"'))
  assert.ok(page.includes('class="gallery"'))
  assert.equal(page.match(/class="education-meta"/g)?.length, 4)
  for (const logo of ['samares.svg','utc.png','maisonneuve.png','mcgill.png']) {
    assert.ok(page.includes('src="/logos/'+logo+'"'))
    assert.ok((await readFile('dist/logos/'+logo)).length > 100)
  }
  assert.equal((page.match(/class="credential"/g) || []).length,20)
  assert.ok(!page.includes('You, Me and Microsoft'))
  for (const cert of ['DevOps Engineer Expert','AI Transformation Leader','Azure AI Apps and Agents Developer Associate','Claude Certified Architect – Foundations (CCAR-F)','Claude Certified Architect – Professional (CCAR-P)']) assert.ok(profile.certs.some(name=>name.includes(cert)))
  assert.ok(page.includes('<span class="credential-code">(CCAR-P)</span>'))
  assert.ok(page.includes('href="https://claude-certified-architect.com/"'))
  assert.equal((page.match(/class="brand-logo employer-brand-logo [^"]*"[^>]*><img/g)||[]).length,10)
  for (const [,file] of page.matchAll(/src="(\/badges\/[^"]+)"/g)) assert.ok((await readFile("dist"+file)).length>100)
  for(let n=1;n<=cvPages[lang];n++){
    const png = await readFile('dist/previews/'+lang+'-'+n+'.png')
    assert.equal(png.toString('ascii',1,4),'PNG')
  }
  assert.match(searchProfile(profile,'SQL'),/950/)
  assert.ok(page.split('id="profile"')[0].includes(profile.intro))
  assert.ok(page.includes(encodeURIComponent(url)))
  assert.doesNotMatch(page,/undefined/)
})
