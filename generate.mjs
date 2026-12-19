import { readFile, mkdir, writeFile } from 'node:fs/promises'
import { render } from './dist-ssr/render.js'

const template = await readFile('dist/index.html','utf8')
const origin = 'https://alaeddinenajjar.com/'
const languages = ['en','fr','es','ar']
const escape = text => text.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const alternates = [...languages,'x-default'].map(lang =>
  `<link rel="alternate" hreflang="${lang}" href="${origin}${lang === 'x-default' ? 'en' : lang}/" />`).join('\n')
for (const lang of languages) {
  const { t, html } = render(lang)
  const title = escape('Alaeddine Najjar | ' + t.lead + ' ' + t.accent)
  const url = origin + lang + '/'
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
    .replace('</head>', alternates + '\n</head>')
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div><script type="application/json" id="profile">${JSON.stringify(t).replaceAll('<','\\u003c')}</script>`)
  await mkdir('dist/' + lang,{recursive:true})
  await writeFile('dist/' + lang + '/index.html',page)
  if (lang === 'en') await writeFile('dist/index.html', page)
}
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${languages.map(lang => '  <url><loc>' + origin + lang + '/</loc></url>').join('\n')}
</urlset>\n`)
