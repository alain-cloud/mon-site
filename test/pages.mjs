import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { compareJob, searchProfile } from '../src/search.js'

const sitemap = await readFile('dist/sitemap.xml','utf8')
const langs = ['en','fr','es','ar']
for (const lang of langs) test(lang + ' — static page, links, CV and profile search', async () => {
  const page = await readFile('dist/' + lang + '/index.html','utf8')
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
  assert.equal((page.match(/class="credential"/g) || []).length,16)
  for (const [,file] of page.matchAll(/src="(\/badges\/[^"]+)"/g)) assert.ok((await readFile("dist"+file)).length>100)
  for(let n=1;n<=(['fr','en'].includes(lang)?8:7);n++){
    const png = await readFile('dist/previews/'+lang+'-'+n+'.png')
    assert.equal(png.toString('ascii',1,4),'PNG')
  }
  assert.match(searchProfile(profile,'SQL'),/950/)
  assert.ok(page.split('id="profile"')[0].includes(profile.intro))
  assert.ok(page.includes(encodeURIComponent(url)))
  assert.doesNotMatch(page,/undefined/)
})

import {routes,strings} from '../src/locales.js'
import {evidence,sourceLinks} from '../src/search.js'
for(const [lang,route] of Object.entries(routes))test(lang+' — recruiter pages and evidence',async()=>{
  const path=lang+'/'+route+'/'
  const html=await readFile('dist/'+path+'index.html','utf8')
  const profile=JSON.parse(html.match(/id="profile">(.+?)<\/script>/)[1])
  assert.ok(html.includes(strings(lang).hub))
  assert.ok(sitemap.includes('https://alaeddinenajjar.com/'+path))
  assert.ok(html.includes('https://alaeddinenajjar.com/share/'+lang+'.png'))
  assert.ok((await readFile('dist/share/'+lang+'.png')).length>1000)
  assert.ok((await readFile('dist/'+lang+'/alaeddine-najjar.vcf','utf8')).includes(profile.emailAddress))
  assert.ok((await readFile('dist/'+lang+'/qr.svg','utf8')).includes('<svg'))
  assert.deepEqual(compareJob(profile,'Amazon Web Services Rust'),[['AWS'],['Rust']])
  assert.ok(evidence(profile,'Azure').length)
  for(const question of ['What languages do you speak?','Quelles langues parlez-vous ?','¿Qué idiomas hablas?','ما اللغات التي تتحدثها؟']){
    const answer=searchProfile(profile,question)
    assert.equal(answer,profile.languageText)
    assert.equal(sourceLinks(profile,answer)[0].id,'credentials')
  }
})
