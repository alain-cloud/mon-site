import {routes,strings} from './src/locales.js'
import {makeContact,world} from './scripts/assets.mjs'
import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { render } from './dist-ssr/render.js'

await writeFile('dist/world.svg',world)
const template = await readFile('dist/index.html','utf8')
const origin = 'https://alaeddinenajjar.com/'
const languages = ['en','fr','es','ar']
const escape = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const urls=[]
for(const hub of [false,true]){
const path = code => code+'/'+(hub ? routes[code]+'/' : '')
const alternates = [...languages,'x-default'].map(lang =>
  `<link rel="alternate" hreflang="${lang}" href="${origin}${path(lang === 'x-default' ? 'en' : lang)}" />`).join('\n')
for (const lang of languages) {
  const { t, html } = render(lang,hub)
  const title = escape('Alaeddine Najjar | ' + (hub ? strings(lang).hub : t.lead + ' ' + t.accent))
  const url = origin + path(lang)
  urls.push(url)
  const schema = JSON.parse(template.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])
  const profile = {
    '@context':'https://schema.org', '@type':'ProfilePage', url, inLanguage:lang,
    description:t.intro,
    mainEntity:{...schema, '@id':origin+'#person', jobTitle:t.lead, url:origin}
  }
  const page = template.replace('lang="en"', `lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () =>
      `<script type="application/ld+json">${JSON.stringify(profile).replaceAll('<','\\u003c')}</script>`)
    .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
    .replace(/((?:og|twitter):title" content=")[^"]+/g, (_,prefix) => prefix + title)
    .replace(/(description" content=")[^"]+/g, (_,prefix) => prefix + escape(t.intro))
    .replace('canonical" href="' + origin, 'canonical" href="' + url)
    .replace('og:url" content="' + origin, 'og:url" content="' + url)
    .replace('</head>', alternates + `<meta property="og:image" content="${origin}share/${lang}.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:image" content="${origin}share/${lang}.png" />
    </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div><script type="application/json" id="profile">${JSON.stringify(t).replaceAll('<','\\u003c')}</script>`)
  await mkdir('dist/' + path(lang),{recursive:true})
  await writeFile('dist/' + path(lang) + 'index.html',page)
  if(!hub) await makeContact(lang,t,url)
  if (!hub && lang === 'en') await writeFile('dist/index.html', page)
}
}
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => '  <url><loc>' + url + '</loc></url>').join('\n')}
</urlset>\n`)
