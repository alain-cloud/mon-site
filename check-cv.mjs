import { createHash } from 'node:crypto'
import { readFile, readdir } from 'node:fs/promises'
import assert from 'node:assert/strict'

const hash = data => createHash('sha256').update(data).digest('hex')
const counts = JSON.parse(await readFile('src/cv-pages.json'))
const manifest = JSON.parse(await readFile('cv-sync.json'))
const allowed = []
for (const lang of ['fr','en','ar']) {
  const page = await readFile('dist/'+lang+'/index.html','utf8')
  const profile = JSON.parse(page.match(/id="profile">(.+?)<\/script>/)[1])
  const data = Object.fromEntries(manifest.fields.map(key=>[key,profile[key]]))
  assert.equal(hash(JSON.stringify(data)),manifest.profiles[lang],lang+' CV outdated. Refresh public CVs with the local export tool.')
  allowed.push('cv/Alaeddine-Najjar-CV-'+lang.toUpperCase()+'.pdf')
  assert.ok(Number.isInteger(counts[lang]) && counts[lang]>0)
  for(let n=1;n<=counts[lang];n++) allowed.push('previews/'+lang+'-'+n+'.png')
}
for(const path of allowed) assert.equal(hash(await readFile('dist/'+path)),manifest.files[path],path)
for(const dir of ['cv','previews']) {
  for(const name of await readdir('dist/'+dir)) assert.ok(allowed.includes(dir+'/'+name),name)
}
console.log('CVs and previews match the three profile snapshots.')
