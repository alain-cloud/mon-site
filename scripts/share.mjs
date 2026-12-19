import { chromium } from '@playwright/test'
import { preview } from 'vite'
import { mkdir } from 'node:fs/promises'
const server=await preview({preview:{host:'127.0.0.1',port:4191,strictPort:true}})
const browser=await chromium.launch()
try{
  await mkdir('public/share',{recursive:true})
  const p=await browser.newPage({viewport:{width:1200,height:630},reducedMotion:'reduce'})
  for(const lang of ['fr','es','ar','en']){
    await p.goto('http://127.0.0.1:4191/'+lang+'/',{waitUntil:'domcontentloaded'})
    await p.addStyleTag({content:`
      .site-shell>*:not(.hero),.hero-actions,.quick,.hero-intro{display:none!important}
      .site-shell{background:radial-gradient(ellipse at 75% 60%,#173b78,#081831 67%);color:white}
      .hero{width:1060px;height:630px;grid-template-columns:58% 42%}
      .hero:before{display:none}
      .hero h2{font-size:64px;font-weight:750}
      .hero h2 em,.hero-name,.hero-name span{color:#92c9ff}
      .hero-name{font-size:25px;margin-bottom:32px}
      .hero-copy:after{content:"alaeddinenajjar.com";display:block;margin-top:45px;font-size:23px}
      [dir=rtl] .hero h2{font-size:56px}
    `})
    await p.evaluate(()=>document.fonts.ready)
    await p.screenshot({path:'public/share/'+lang+'.png'})
  }
}finally{await browser.close();server.httpServer.close()}
