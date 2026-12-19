import { XMLParser } from 'fast-xml-parser'
import { readFile,writeFile } from 'node:fs/promises'
const origin='https://blog.alaeddinenajjar.com'
const destination='src/posts.json'
try {
  const xml=process.argv[2] ? await readFile(process.argv[2],'utf8') :
    await (await fetch(origin+'/feed.xml',{signal:AbortSignal.timeout(12000)})).text()
  const {feed}=new XMLParser({ignoreAttributes:false,processEntities:false}).parse(xml)
  const posts=[feed.entry].flat().map(entry=>({
    title:String(entry.title['#text']??entry.title).replaceAll('&amp;','&'),
    url:[entry.link].flat().find(link=>link['@_rel']==='alternate')?.['@_href']??entry.id,
    date:String(entry.published??entry.updated).slice(0,10)
  })).filter(p=>p.title && new URL(p.url).origin===origin && /^\d{4}-\d{2}-\d{2}$/.test(p.date))
    .sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3)
  if(!posts.length) throw Error('Empty feed')
  await writeFile(destination,JSON.stringify(posts,null,2)+'\n')
} catch(error) {
  console.warn('Using saved blog feed',error.message)
  JSON.parse(await readFile(destination,'utf8'))
}
