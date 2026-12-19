import cvPages from './cv-pages.json'
import { badgeFor } from './badges.js'
import { useEffect, useRef, useState } from 'react'
import { BrandLogo } from './Experience.jsx'
import { certificationBrand } from './brands.js'

import { labels } from './features.js'

export function Theme({label}) {
  const [dark,setDark] = useState(false)
  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const sync = () => {
      let theme
      try { theme = localStorage.getItem('theme') } catch { /* private browsing */ }
      const enabled = theme ? theme === 'dark' : media.matches
      document.documentElement.dataset.theme = enabled ? 'dark' : 'light'
      setDark(enabled)
    }
    sync()
    media.addEventListener('change',sync)
    return () => media.removeEventListener('change',sync)
  },[])
  return <button className="theme" aria-label={label} aria-pressed={dark} onClick={()=>{
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try { localStorage.setItem('theme',theme) } catch { /* session only */ }
  }}>{dark ? '☀' : '☾'}</button>
}

export function Preview({language,t,cv}) {
  const dialog = useRef(null)
  const [page,setPage] = useState(0)
  const l = labels[language]
  const count = cvPages[language]
  function go(n) {
    setPage(n)
    dialog.current.querySelector('.paper').scrollTop = 0
  }
  return <>
    <button className="preview" onClick={()=>{go(1);dialog.current.showModal()}}>{l[1]}</button>
    <dialog ref={dialog} onClose={()=>setPage(0)} aria-label={l[1]}>
      <div className="pdfbar">
        <a href={cv} download>{t.cv} ↓</a>
        <button disabled={page<=1} onClick={()=>go(page-1)} aria-label={l[14]}>‹</button>
        <bdi dir="ltr" aria-live="polite">{page} / {count}</bdi>
        <button disabled={page>=count} onClick={()=>go(page+1)} aria-label={l[15]}>›</button>
        <button onClick={()=>dialog.current.close()} aria-label={t.assistantClose}>×</button>
      </div>
      <div className="paper">{page>0 && <img key={page} src={`/previews/${language}-${page}.png`} alt={l[1]+' '+page}/>}</div>
    </dialog>
  </>
}

export function Leadership({t,l}) {
  const items = [t.teamImpact,t.impacts.at(-1)[1],t.platformImpact,t.costImpact]
  return <section className="leadership section-wrap" id="leadership">
    <div className="section-heading"><p className="eyebrow">{t.focus}</p><h2>{l[3]}</h2></div>
    <div className="pillars">{items.map((text,i)=><article key={i}>
      <h3>{l[4+i]}</h3><p>{text.split(/(7 M€|15 M€|€7M|€15M|7 ملايين يورو|15 مليون يورو)/).map((part,k)=>k%2?<strong key={k}>{part}</strong>:part)}</p>
    </article>)}</div>
  </section>
}

export function Gallery({t,l}) {
  const [filter,setFilter] = useState('')
  const providers = [...new Set(t.certs.map(c=>certificationBrand(c).label))]
  const certs = t.certs.filter(c=> !filter || certificationBrand(c).label===filter)
  return <div className="gallery">
    <label>{t.credentialsEyebrow} <select value={filter} onChange={e=>setFilter(e.target.value)}>
      <option value="">{l[2]} ({t.certs.length})</option>
      {providers.map(name=><option key={name}>{name}</option>)}
    </select></label>
    <div className="cert-list" aria-live="polite">{certs.map(cert=>{
      const badge = badgeFor(cert)
      return <div className="cert-item" key={cert}>
        {badge ? <a className="credential" href={badge.source} target="_blank" rel="noopener noreferrer">
          <img loading="lazy" decoding="async" width="104" height="104" src={'/badges/'+badge.file} alt=""/>
          <bdi>{cert.split(/(\(CCAR-P\))/).map(part =>
            part === '(CCAR-P)' ? <span className="credential-code" key={part}>{part}</span> : part
          )} <span aria-hidden="true">↗</span></bdi>
        </a> : <><BrandLogo {...certificationBrand(cert)} className="cert-brand-logo"/><bdi>{cert}</bdi></>}
      </div>
    })}</div>
  </div>
}
