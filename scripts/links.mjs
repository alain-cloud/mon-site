import {readFile,access} from 'node:fs/promises'
import {routes} from '../src/locales.js'
import assert from 'node:assert/strict'
const pages=new Map()
for(const [lang,route] of Object.entries(routes)){
  for(const path of ['/'+lang+'/', '/'+lang+'/'+route+'/']){
    pages.set(path,await readFile('dist'+path+'index.html','utf8'))
  }
}
const external=new Set()
for(const [path,page] of pages){
  for(const [,value] of page.matchAll(/(?:href|src)="([^"]+)"/g)){
    const url=new URL(value.replaceAll('&amp;','&'),'https://alaeddinenajjar.com'+path)
    if(url.hostname!=='alaeddinenajjar.com'){
      if(url.protocol==='https:')external.add(url.href)
      continue
    }
    const target=pages.get(url.pathname)
    if(!target)await access('dist'+url.pathname)
    if(url.hash)assert.ok(target?.includes('id="'+url.hash.slice(1)+'"'),path+' → '+value)
  }
}
console.log(pages.size+' pages checked, '+external.size+' external URLs')
if(process.argv.includes('--external')){
  for(const url of external){
    try{
      const response=await fetch(url,{method:'HEAD',signal:AbortSignal.timeout(8000)})
      if(!response.ok) console.warn('::warning::HTTP '+response.status+' '+url)
    }catch{console.warn('::warning::Unable to reach '+url)}
  }
}
