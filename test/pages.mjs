import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { searchProfile } from '../src/search.js'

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
  const [role, savings, certs, languages] = profile.topics
  assert.ok(searchProfile(profile,role).includes(profile.jobs[0].company))
  assert.match(searchProfile(profile,savings), /950/)
  assert.ok(searchProfile(profile,certs).includes(profile.certs[0]))
  assert.equal(searchProfile(profile,languages),profile.languageText)
  assert.equal(searchProfile(profile,'xyzzy'),profile.noMatch)
  assert.equal(searchProfile(profile,'Contact'),profile.emailAddress)
  assert.match(searchProfile(profile,'SQL'),/950/)
  assert.ok(page.split('id="profile"')[0].includes(profile.intro))
  assert.ok(page.includes(encodeURIComponent(url)))
  assert.doesNotMatch(page,/undefined/)
})
