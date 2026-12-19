import {routes,strings} from './locales.js'
import {Journey,Matrix,Compare,ContactCard,Reading,Questions,Presentation} from './Portfolio.jsx'
import Cloud from './Cloud.jsx'
import { useEffect, useState } from 'react'
import './App.css'
import { ProjectDetails, BrandLogo } from './Experience.jsx'
import { labels, useMotion } from './features.js'
import { Theme, Preview, Leadership, Gallery } from './Features.jsx'
import './modern.css'
import { sourceLinks, searchProfile } from './search.js'
import { employerBrand } from './brands.js'
import Cases from './Cases.jsx'

const sectionIds = ['about', 'expertise', 'architecture', 'community', 'experience', 'credentials', 'contact']

export default function App({ language, t, hub=false }) {
  useMotion()
  const l = labels[language]
  const [menu,setMenu] = useState(false)
  const [history,setHistory] = useState([])
  const s = strings(language)
  const home = hub ? '/'+language+'/' : ''
  const hubPath = '/'+language+'/'+routes[language]+'/'
  const kit = {s,l,t,home,language}
  const cv = '/cv/Alaeddine-Najjar-CV-' + language.toUpperCase() + '.pdf'
  const url = 'https://alaeddinenajjar.com' + (hub ? hubPath : '/'+language+'/')
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [assistantAnswer, setAssistantAnswer] = useState('')
  const askAssistant = text => {
    const answer = searchProfile(t,text)
    setQuestion('')
    setAssistantAnswer(answer)
    setHistory(items=>[...items.slice(-4),{text,answer}])
  }
  const [linkCopied, setLinkCopied] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const prompt = {about:s.location,experience:t.jobs[0].company.split(' · ')[0],credentials:t.topics[2]+' Azure',expertise:'FinOps',architecture:'Azure',community:s.languages,contact:'Contact'}[activeSection]
  const copyPortfolioLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setLinkCopied(true)
      window.setTimeout(() => setLinkCopied(false), 2200)
    } catch (error) { console.error('Unable to copy portfolio link', error) }
  }
  useEffect(() => {
    let frame = 0
    const updateActiveSection = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const marker = window.scrollY + window.innerHeight * 0.34
        let current = 'about'
        for (const id of sectionIds) {
          const section = document.getElementById(id)
          if (section && section.getBoundingClientRect().top + window.scrollY <= marker) current = id
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = 'contact'
        setActiveSection((previous) => previous === current ? previous : current)
      })
    }
    const revealJob = () => {
      if(!/^#job-\d+$/.test(location.hash)) return
      const detail = document.getElementById(location.hash.slice(1))?.querySelector('details')
      if(detail) detail.open=true
    }
    revealJob()
    window.addEventListener('hashchange',revealJob)
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange',revealJob)
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  return (
    <main className="site-shell" id="top">
      <a className="skip-link" href="#about">{t.skipToContent}</a>
      <header className="topbar" onKeyDown={e=>{
        if(e.key==='Escape'){setMenu(false);e.currentTarget.querySelector('.hamburger').focus()}
      }}>
        <a className="wordmark" href="#top"><img src="/favicon.svg" width="32" height="32" alt="AN · Alaeddine Najjar" /></a>
        <button className="hamburger" aria-controls="navigation" aria-expanded={menu} aria-label={t.mainNav} onClick={()=>{setMenu(!menu);setAssistantOpen(false)}}>{menu?'×':'☰'}</button>
        <nav id="navigation" className={'nav-links'+(menu?' expanded':'')} onClick={()=>setMenu(false)} aria-label={t.mainNav}>
          {t.nav.map((label, index) => <a key={label} className={activeSection === sectionIds[index] ? 'active' : ''} aria-current={activeSection === sectionIds[index] ? 'location' : undefined} href={home+'#'+sectionIds[index]}>{label}</a>)}
          <a href="https://blog.alaeddinenajjar.com" rel="noopener noreferrer">{t.blogLabel}</a>
        </nav>
        <div className="top-actions">
          <div className="language-switch" role="group" aria-label={t.languageSelection}>
            {['fr', 'en', 'es', 'ar'].map((code, index) => <span className="language-option" key={code}><a href={'/'+code+'/'+(hub ? routes[code]+'/' : '')} hrefLang={code} lang={code} className={language === code ? 'active' : ''} aria-current={language === code ? 'page' : undefined} onClick={() => { try { localStorage.setItem('language', code) } catch { /* storage disabled */ } }}>{code.toUpperCase()}</a>{index < 3 && <i>/</i>}</span>)}
          </div>
          <Theme label={l[0]}/>
          <button className="chat-icon" aria-label={t.assistantTitle} aria-expanded={assistantOpen}
            onClick={()=>{setMenu(false);setAssistantOpen(!assistantOpen)}}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M5 3h14q3 0 3 3v9q0 3-3 3h-8l-6 4v-4q-3 0-3-3V6q0-3 3-3Z"/><path d="M7 9h10M7 13h6"/>
            </svg>
          </button>
          <a className="header-download" href={`mailto:${t.emailAddress}`}>{t.email} <span>↗</span></a>
        </div>
      </header>

      <section className="hero section-wrap" id="about">
        <div className="hero-copy">
          {hub && <p className="hub-label">{s.hub}</p>}
          <h1 className="hero-name">{language === 'ar' ? <>علاء الدين <span>النّجار</span></> : <>Alaeddine <span>Najjar</span></>}</h1>
          <h2>{t.heroLead} <em>{t.heroAccent}</em></h2>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button button-dark" href={hub?'#match':'#experience'}>{hub?l[8]:t.cta}<span>↘</span></a>
            <Preview language={language} t={t} cv={cv}/>
            <a className="text-link" href={cv} download>{t.cv}<span>↓</span></a>
          </div>
          <div className="quick">
            <a href={hub?home:hubPath}>{hub?s.full:s.hub} ↗</a>
            <Presentation {...kit}/>
          </div>
        </div>
        <Cloud />
      </section>

      <section id="outcomes" className="metrics section-wrap" aria-label={t.impactLabel}>
        {[[t.years, t.yearsLabel], ...t.impacts.slice(0, 3)].map(([value, label]) =>
          <article key={value}>
            <strong><span className="spoken">{value}</span><bdi aria-hidden="true" dir={/[أ-ي]/.test(value) ? 'rtl' : 'ltr'}>{value}</bdi></strong>
            <p>{label}</p>
          </article>
        )}
      </section>

      {hub && <section id="match" className="section-wrap block match"><h2>{s.compare}</h2><p>{t.assistantPrompt}</p><Compare {...kit}/></section>}
      <Leadership t={t} l={l}/>
      <section id="impact" className="impact-section section-wrap" aria-labelledby="impact-title">
        <div className="section-heading impact-heading">
          <p className="eyebrow">{t.impactLabel}</p>
          <h2 id="impact-title">{t.impactTitle}</h2>
          <p className="location">{t.based}</p>
        </div>
        <div className="impact-grid">
          {t.impacts.slice(3,4).map(([metric, text]) =>
            <article className="impact-item" key={metric}>
              <strong>{metric}</strong><p>{text}</p>
            </article>
          )}
        </div>
      </section>

      <Matrix {...kit}/>
      <Journey {...kit}/>
      <Cases {...kit}/>
      {!hub && <>
      <section className="expertise-section section-wrap" id="expertise">
        <div className="section-heading"><p className="eyebrow">{t.expertiseEyebrow}</p><h2>{t.expertiseTitle}</h2><p className="section-intro">{t.expertiseIntro}</p></div>
        <div className="expertise-list">{t.expertise.map(([number, title, text]) => <article className="expertise-row" key={number}><span className="row-number">{number}</span><h3>{title}</h3><p>{text}</p><span className="row-arrow">↗</span></article>)}</div>
      </section>

      <section className="work-section section-wrap" id="architecture" aria-labelledby="work-title">
        <div className="section-heading"><p className="eyebrow">{t.workEyebrow}</p><h2 id="work-title">{t.workTitle}</h2><p className="section-intro">{t.workIntro}</p></div>
        <div className="work-grid">{t.work.map((item) => <article className="work-card" key={item.article}>
          <p className="work-type">{t.workType}</p>
          <h3><a href={item.article} target="_blank" rel="noopener noreferrer">{item.title}</a></h3>
          <p className="work-description">{item.description}</p>
          <div className="work-links">
            <a href={item.article} target="_blank" rel="noopener noreferrer">{t.workArticleLabel}<span aria-hidden="true">↗</span></a>
            <a href={item.example} target="_blank" rel="noopener noreferrer">{t.workExampleLabel}<span aria-hidden="true">↗</span></a>
          </div>
        </article>)}</div>
        <p className="work-records-link"><a href="https://blog.alaeddinenajjar.com/architecture-decisions/" target="_blank" rel="noopener noreferrer">{t.workAdrLabel}<span aria-hidden="true">↗</span></a></p>
      </section>

      <Reading {...kit}/>
      <section className="community-section section-wrap" id="community">
        <div className="section-heading"><p className="eyebrow">{t.communityEyebrow}</p><h2>{t.communityTitle}</h2><p className="section-intro">{t.communityIntro}</p></div>
        <a className="community-article" href={t.articleUrl} target="_blank" rel="noreferrer">
          <div><span className="community-source">{t.articleSource} · {t.articleDate}</span><h3>{t.articleTitle}</h3><p>{t.articleDescription}</p><span className="community-link">{t.articleLinkLabel} ↗</span></div>
        </a>
        <h3 className="community-videos-title">{t.videosTitle}</h3>
        <div className="community-video-grid">{[
          { title: t.videoOneTitle, id: t.videoOneId, duration: t.videoOneDuration },
          { title: t.videoTwoTitle, id: t.videoTwoId, duration: t.videoTwoDuration },
        ].map((video) => <article className="community-video" key={video.id}><div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen /></div><div className="video-caption"><h4>{video.title}</h4><span>{video.duration}</span><a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">{t.videoLinkLabel} ↗</a></div></article>)}</div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-wrap experience-inner">
          <div className="section-heading"><p className="eyebrow">{t.experienceEyebrow}</p><h2>{t.experienceTitle}</h2><p className="section-intro">{t.experienceIntro}</p></div>
          <div className="timeline">
            <label>{l[17]}
              <select className="employers" defaultValue="" onChange={event=>{
                const job = document.getElementById(event.target.value)
                if(!job) return
                const details = job.querySelector('details')
                if (details) details.open = true
                job.scrollIntoView({block:'start'})
                const focusTarget = job.querySelector('summary') ?? job
                focusTarget.focus({preventScroll:true})
                event.target.value=''
              }}>
                <option value="">—</option>
                {t.jobs.map((job,i)=><option key={job.company} value={'job-'+i}>{job.company}</option>)}
              </select>
            </label>
            {t.jobs.map((job,i) => {
            const careerProjects = t.careerProjectGroups.find((group) => job.company.startsWith(group.title))
            return <article id={'job-'+i} className="job" tabIndex={-1} key={job.company}>
              <div className="job-date">{job.date}</div>
              <div className="job-content"><span className="timeline-dot" /><h3 className="employer-heading"><BrandLogo {...employerBrand(job.company)} label={job.company} className="employer-brand-logo" />{job.company}</h3><p className="job-title">{job.title}</p>
                {job.text?.trim() && <details className="job-overview"><summary>{t.experienceDetailsLabel}</summary><p className="job-description">{job.text}</p></details>}
                {job.company.startsWith('Fujitsu') && <ProjectDetails groups={t.projectGroups} toggleLabel={t.projectsToggleLabel} roleLabel={t.projectRoleLabel} />}
                {careerProjects && <ProjectDetails groups={[careerProjects]} toggleLabel={t.careerProjectsToggleLabel} roleLabel={t.careerProjectRoleLabel} />}
              </div>
            </article>
          })}</div>
        </div>
      </section>

      </>}
      <section className="credentials-section section-wrap" id="credentials">
        <div className="section-heading"><p className="eyebrow">{t.credentialsEyebrow}</p><h2>{t.credentialsTitle}</h2><p className="section-intro">{t.credentialsIntro}</p></div>
        <div className="credentials-grid"><Gallery t={t} l={l}/><div className="detail-cards"><article><p className="eyebrow">{t.education}</p><p className="detail-copy">{t.educationText.split('\n').map((line) => <span key={line}>{line}</span>)}</p></article><article><p className="eyebrow">{t.languages}</p><p className="detail-copy">{t.languageText.split('\n').map((line) => <span key={line}>{line}</span>)}</p></article><article><p className="eyebrow">{t.recognition}</p><p className="detail-copy">{t.recognitionText}</p></article></div></div>
      </section>

      <Questions {...kit}/>
      <ContactCard {...kit}/>
      <section className="closing-section section-wrap" id="contact">
        <div className="closing-copy">
          <p className="eyebrow">{t.closingEyebrow}</p><h2>{t.closingTitle}</h2><p>{t.closingText}</p>
          <div className="closing-primary-actions"><a className="telegram-cta" href={t.telegramUrl} target="_blank" rel="noreferrer">{t.telegramLabel}<span>↗</span></a><a className="telegram-cta email-cta" href={`mailto:${t.emailAddress}`}>{t.emailCta}<span>↗</span></a></div>
        </div>
        <aside className="sharing-card" aria-label={t.shareTitle}>
          <p className="sharing-eyebrow">{t.shareEyebrow}</p><h3>{t.shareTitle}</h3>
          <a className="share-primary" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer"><span className="linkedin-mark">in</span>{t.shareLabel}<span className="share-arrow">↗</span></a>
          <button className="copy-link" type="button" onClick={copyPortfolioLink}>{linkCopied ? t.copiedLabel : t.copyLinkLabel}<span>{linkCopied ? '✓' : '⧉'}</span></button>
          <p className="share-helper">{t.shareHelper}</p>
        </aside>
        <div className="closing-decoration" aria-hidden="true">✳</div>
      </section>
      <footer className="footer section-wrap"><span>{t.footer}</span><a href="#top">{t.backTop}</a></footer>
      <aside className="recruiter-assistant" onKeyDown={e => { if (e.key === "Escape") { setAssistantOpen(false); document.querySelector(matchMedia('(max-width:800px)').matches ? '.chat-icon' : '.assistant-launcher').focus() } }}>
        {assistantOpen && <div className="assistant-panel" role="dialog" aria-modal="false" aria-labelledby="assistant-title">
          <div className="assistant-heading">
            <strong id="assistant-title">{t.assistantTitle}</strong>
            <button type="button" onClick={() => setAssistantOpen(false)} aria-label={t.assistantClose}>×</button>
          </div>
          <p>{t.assistantPrompt}</p>
          <div className="assistant-topics">
            {[prompt,...t.topics, ...(/azure|aws|finops/i.test(history.at(-1)?.text || '') ? [t.topics[2]+' '+history.at(-1).text.match(/azure|aws|finops/i)[0].toUpperCase()] : [])].filter(topic=>topic!==history.at(-1)?.text).map(topic => <button key={topic} type="button" onClick={() => askAssistant(topic)}>{topic}</button>)}
          </div>
          <form onSubmit={event => { event.preventDefault(); askAssistant(question) }}>
            <input aria-label={t.assistantPlaceholder} autoFocus value={question}
              onChange={event => { setQuestion(event.target.value); setAssistantAnswer('') }}
              placeholder={t.assistantPlaceholder} required maxLength={500} />
            <button type="submit">{t.assistantSend}</button>
          </form>
          <div role="status">{assistantAnswer && <p className="assistant-answer">{assistantAnswer}</p>}</div>
          {assistantAnswer && <div className="jump">
            {sourceLinks(t,assistantAnswer).map(({id,title})=><a href={home+'#'+id} key={id} onClick={()=>setAssistantOpen(false)}>{title} ↗</a>)}
          </div>}
          {history.length>0 && <details className="history"><summary>{l[12]} ({history.length})</summary>
            {history.map(({text,answer},i)=><article key={i}><strong>{text}</strong><p>{answer}</p></article>)}
            <button onClick={()=>{setHistory([]);setAssistantAnswer('')}}>{l[13]}</button>
          </details>}
          <details className="history"><summary>{l[8]}</summary>
            <Compare {...kit}/>
          </details>
          <div className="assistant-links">
            <a href={cv} download>{t.cv}</a>
            <a href={`mailto:${t.emailAddress}`}>{t.email}</a>
          </div>
        </div>}
        <button type="button" className="assistant-launcher" aria-expanded={assistantOpen}
          onClick={() => setAssistantOpen(!assistantOpen)}>{t.assistantTitle}</button>
      </aside>
    </main>
  )
}
