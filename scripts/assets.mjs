import {readFile,writeFile} from 'node:fs/promises'
import {feature} from 'topojson-client'
import QRCode from 'qrcode'
const atlas=JSON.parse(await readFile('node_modules/world-atlas/land-110m.json','utf8'))
const land=feature(atlas,atlas.objects.land).features[0].geometry.coordinates
// Equirectangular projection. Keep coastlines and markers in the same coordinate system.
const path=land.flat().map(ring=>ring.map(([lon,lat],i)=>
  (i?'L':'M')+((lon+180)*3).toFixed(1)+' '+((90-lat)*3).toFixed(1)).join('')+'Z').join('')
export const world=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 540"><path fill="#669bee" fill-rule="evenodd" d="${path}"/></svg>`
export async function contactAssets(t,url){
  const card=['BEGIN:VCARD','VERSION:3.0','N:Najjar;Alaeddine;;;','FN:Alaeddine Najjar',
    'EMAIL;TYPE=INTERNET:'+t.emailAddress,'URL:'+url,'END:VCARD',''].join('\r\n')
  return {card,qr:await QRCode.toString(url,{type:'svg',margin:4,errorCorrectionLevel:'M'})}
}
export async function makeContact(lang,t,url){
  const {card,qr}=await contactAssets(t,url)
  await writeFile('dist/'+lang+'/alaeddine-najjar.vcf',card)
  await writeFile('dist/'+lang+'/qr.svg',qr)
}
