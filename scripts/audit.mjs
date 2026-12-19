import {chromium} from '@playwright/test'
import {preview} from 'vite'
import {mkdir,writeFile} from 'node:fs/promises'
import {launch} from 'chrome-launcher'
import lighthouse from 'lighthouse'
const server=await preview({preview:{host:'127.0.0.1',port:4193,strictPort:true}})
const chrome=await launch({chromePath:process.env.GITHUB_ACTIONS ? '/usr/bin/google-chrome' : chromium.executablePath(),chromeFlags:['--headless','--disable-dev-shm-usage']})
try{
  await mkdir('reports',{recursive:true})
  for(const path of ['fr','fr/recruteurs']){
    const result=await lighthouse('http://127.0.0.1:4193/'+path+'/',{
      port:chrome.port,onlyCategories:['performance','seo','accessibility'],output:'html',logLevel:'error'
    })
    await writeFile('reports/'+path.replace('/','-')+'.html',result.report)
    for(const category of Object.values(result.lhr.categories)){
      console.log(path,category.id,category.score)
      if(category.score<.9)console.warn('::warning::'+path+' '+category.id+' below 90')
    }
    for(const audit of Object.values(result.lhr.audits))if(audit.score===0)console.log(audit.id,audit.details?.items?.[0]?.node?.selector)
  }
}finally{await chrome.kill();server.httpServer.close()}
