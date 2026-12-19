import {useState,useRef,useEffect} from 'react'
import {compareJob, evidence} from './search.js'
import posts from './posts.json'
import './portfolio.css'

export function Journey({t,s,home}) {
  const regions=[
    {name:s.france,ids:[0,4,5,6],lon:2,lat:47},
    {name:s.canada,ids:[1,2,3],lon:-73.56,lat:45.5},
    {name:s.tunisia,ids:[7,8,9],lon:10,lat:34}
  ]
  const [index,choose]=useState(0)
  return <section className="section-wrap block" id="journey">
    <h2>{s.map}</h2>
    <div className="atlas">
      <div className="earth" dir="ltr">
        <img src="/world.svg" alt="" loading="lazy" width="1080" height="540"/>
        {regions.map(({name,lon,lat},i)=><button key={i} style={{left:(lon+180)/3.6+'%',top:(90-lat)/1.8+'%'}}
          aria-label={name} aria-pressed={i===index} onClick={()=>choose(i)}/>)}
      </div>
      <div className="places">
        <div className="choices">{regions.map(({name},i)=><button key={i} aria-pressed={i===index} onClick={()=>choose(i)}>{name}</button>)}</div>
        <div aria-live="polite">{regions[index].ids.map(id=><a key={id} href={home+'#job-'+id}>
          <bdi>{t.jobs[id].company}</bdi><small>{t.jobs[id].date} ↗</small></a>)}</div>
      </div>
    </div>
  </section>
}

export function Matrix({s,t,home}) {
  const rows=[
    ['Cloud','Azure · AWS · Citrix · VMware',2],
    ['Architecture','TOGAF · Azure · Active Directory',1],
    [s.security,'IAM · RBAC · ABAC',1],
    ['FinOps','SQL Server · Azure',0],
    [s.leadership,t.focusText,0]
  ]
  return <section className="section-wrap block" id="skills">
    <h2>{s.skills}</h2>
    <div className="matrix">{rows.map(([name,tools,i])=><a key={name} href={home+'#job-'+i}>
      <strong>{name}</strong><bdi>{tools}</bdi><span>{t.jobs[i].company.split(' · ')[0]} ↗</span>
    </a>)}</div>
  </section>
}

export function Compare({t,s,l,home}) {
  const [text,change]=useState('')
  const [result,show]=useState(null)
  const headings=[l[10],s.missing]
  const sources=name=>evidence(t,name)
  const report=result && result.map((terms,i)=>headings[i]+'\n'+terms.map(name=>
    name+(i?'':' — '+sources(name).map(x=>x.title).join(', '))).join('\n')).join('\n\n')
  return <div className="compare">
    <textarea maxLength={12000} placeholder={l[9]} aria-label={l[9]} value={text}
      onChange={e=>{change(e.target.value);show(null)}}/>
    <button disabled={!text.trim()} onClick={()=>show(compareJob(t,text))}>{l[8]}</button>
    <button onClick={()=>{change('');show(null)}}>{l[13]}</button>
    {result && <div role="status">{result.flat().length ? <>
      {result.map((items,i)=><div key={i}><h4>{headings[i]} ({items.length})</h4>
        {i ? items.join(' · ') : items.map(name=><div key={name} className="proof"><strong>{name}</strong>
          {sources(name).map(x=><a href={home+'#'+x.id} key={x.id}>{x.title} ↗</a>)}</div>)}
      </div>)}
      <p>{s.disclaimer}</p>
      <a download="Alaeddine-Najjar.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent('Alaeddine Najjar\n'+report+'\n\n'+s.disclaimer)}>{s.export} ↓</a>
    </> : l[16]}</div>}
  </div>
}

export function ContactCard({language,s,t}) {
  return <section className="section-wrap contact-strip block">
    <div><h2>{s.share}</h2><a href={'/'+language+'/alaeddine-najjar.vcf'} download>{s.save} ↓</a>
    <a href={'mailto:'+t.emailAddress}>{t.email} ↗</a></div>
    <a download={'AN-'+language+'.svg'} href={'/'+language+'/qr.svg'}><img width="112" height="112" loading="lazy" src={'/'+language+'/qr.svg'} alt={s.mobile}/></a>
  </section>
}

export function Reading({s}){
  return <section className="section-wrap block"><h2>{s.latest}</h2>
    <div className="reading">{posts.map(post=><a key={post.url} href={post.url} lang="en" dir="ltr">
      <time>{post.date}</time><strong>{post.title} ↗</strong>
    </a>)}</div>
  </section>
}

export function Questions({t,s}){
  const faq=[[s.location,t.based],[s.languages,t.languageText],[s.current,t.jobs[0].company+' · '+t.jobs[0].title]]
  return <section className="section-wrap block cases"><h2>{s.faq}</h2>
    {faq.map(([q,a])=><details key={q}><summary>{q}</summary><p style={{whiteSpace:'pre-line'}}>{a}</p></details>)}
  </section>
}

export function Presentation({t,s,l}) {
  const dialog=useRef(null)
  const [index,set]=useState(0)
  const [full,setFull]=useState(false)
  const slides=[
    ['Alaeddine Najjar',t.heroLead+' '+t.heroAccent,t.intro],
    [t.impactLabel,t.impacts[0][0],t.impacts[0][1],t.impacts[1].join(' · ')],
    [s.leadership,t.jobs[0].company,t.impacts.at(-1)[1]],
    [t.experienceEyebrow,t.jobs[1].company,t.jobs[1].text],
    [t.experienceEyebrow,t.jobs[2].company,t.jobs[2].text],
    [s.share,'Alaeddine Najjar',t.emailAddress,t.based]
  ]
  const [tag,title,body,more]=slides[index]
  useEffect(()=>{
    const sync=()=>setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange',sync)
    return ()=>document.removeEventListener('fullscreenchange',sync)
  },[])
  return <>
    <button className="interview" onClick={()=>{set(0);dialog.current.showModal()}}>{s.present} ⛶</button>
    <dialog className="slides" aria-label={s.present} ref={dialog} onClose={()=>{if(document.fullscreenElement)document.exitFullscreen();dialog.current.classList.remove("maximized");setFull(false)}} onKeyDown={e=>{
      if(e.key==='ArrowRight')set(Math.min(index+1,slides.length-1))
      if(e.key==='ArrowLeft')set(Math.max(0,index-1))
    }}>
      <div className="slide-controls"><span>{index+1} / {slides.length}</span>
        <button onClick={async()=>{
          try {
            if(!document.fullscreenEnabled || (navigator.vendor.includes('Apple'))){
              setFull(dialog.current.classList.toggle('maximized'))
            } else if(document.fullscreenElement)await document.exitFullscreen()
            else await document.documentElement.requestFullscreen()
          } catch { dialog.current.classList.toggle('maximized');setFull(dialog.current.classList.contains('maximized')) }
        }}>{full?s.exit:s.fullscreen}</button>
        <button onClick={async()=>{
          if(document.fullscreenElement)await document.exitFullscreen()
          dialog.current.close()
        }} aria-label={t.assistantClose}>×</button></div>
      <article key={index} aria-live="polite"><small>{tag}</small><h2>{title}</h2><p>{body}</p><p>{more}</p></article>
      <div className="slide-controls"><button disabled={!index} onClick={()=>set(index-1)}>{l[14]}</button>
        <button disabled={index===slides.length-1} onClick={()=>set(index+1)}>{l[15]}</button></div>
    </dialog>
  </>
}
