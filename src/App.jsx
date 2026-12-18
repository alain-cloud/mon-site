import { useEffect, useState } from 'react'
import './App.css'
import { ProjectDetails, BrandLogo } from './Experience.jsx'
import { searchProfile } from './search.js'
import { employerBrand, certificationBrand } from './brands.js'
import Cases from './Cases.jsx'

const sectionIds = ['about', 'expertise', 'architecture', 'community', 'experience', 'credentials', 'contact']

export default function App({ language, t }) {
  const cv = '/cv/Alaeddine-Najjar-CV-' + language.toUpperCase() + '.pdf'
  const url = 'https://alaeddinenajjar.com/' + language + '/'
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [assistantAnswer, setAssistantAnswer] = useState('')
  const [assistantBusy, setAssistantBusy] = useState(false)
  const [linkCopied, setLinkCopied] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const copyPortfolioLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setLinkCopied(true)
      window.setTimeout(() => setLinkCopied(false), 2200)
    } catch (error) { console.error('Unable to copy portfolio link', error) }
  }
  const askAssistant = async (event) => {
    event.preventDefault()
    const endpoint = import.meta.env.VITE_RECRUITER_ASSISTANT_ENDPOINT
    if (!endpoint) {
      setAssistantAnswer(searchProfile(t, question))
      return
    }
    setAssistantBusy(true); setAssistantAnswer('')
    try {
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ language, question, profile: t }) })
      if (!response.ok) throw new Error('Assistant request failed')
      const result = await response.json()
      const answer = typeof result.answer === 'string' ? result.answer.slice(0, 2000) : ''
      setAssistantAnswer(answer || searchProfile(t, question))
    } catch {
      setAssistantAnswer(searchProfile(t, question))
    } finally { setAssistantBusy(false) }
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
    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [])

  return (
    <main className="site-shell" id="top">
      <a className="skip-link" href="#about">{t.skipToContent}</a>
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Alaeddine Najjar">AN<span>.</span></a>
        <nav className="nav-links" aria-label={t.mainNav}>
          {t.nav.map((label, index) => <a key={label} className={activeSection === sectionIds[index] ? 'active' : ''} aria-current={activeSection === sectionIds[index] ? 'location' : undefined} href={`#${sectionIds[index]}`}>{label}</a>)}
          <a href="https://blog.alaeddinenajjar.com" rel="noopener noreferrer">{t.blogLabel}</a>
        </nav>
        <div className="top-actions">
          <div className="language-switch" role="group" aria-label={t.languageSelection}>
            {['fr', 'en', 'es', 'ar'].map((code, index) => <span className="language-option" key={code}><a href={`/${code}/`} hrefLang={code} lang={code} className={language === code ? 'active' : ''} aria-current={language === code ? 'page' : undefined} onClick={() => { try { localStorage.setItem('language', code) } catch { /* storage disabled */ } }}>{code.toUpperCase()}</a>{index < 3 && <i>/</i>}</span>)}
          </div>
          <a className="header-download" href={cv} download>{t.cv} <span>↗</span></a>
        </div>
      </header>

      <section className="hero section-wrap" id="about">
        <div className="hero-copy">
          <h1 className="hero-name">{language === 'ar' ? <>علاء الدين <span>النّجار</span></> : <>Alaeddine <span>NAJJAR</span></>}</h1>
          <div className="availability">{t.available}</div>
          <p className="role-label">{t.role}</p>
          <h2>{t.heroLead} <em>{t.heroAccent}</em></h2>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#experience">{t.cta}<span>↗</span></a>
            <a className="text-link" href={cv} download>{t.cv}<span>↓</span></a>
          </div>
          <a className="direct-contact" href={`mailto:${t.emailAddress}`}>{t.email} ↗</a>
          <p className="location"><span>⌖</span>{t.based}</p>
        </div>
        <aside className="hero-card" aria-label={t.focus}>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="card-monogram">AN</div>
          <div className="profile-card-heading"><small>{t.focus}</small><h3>{t.cardTitle}</h3><p>{t.cardTagline}</p></div>
          <div className="hero-card-bottom">
            <div className="profile-card-years"><span>{t.years}</span><p>{t.yearsLabel}</p></div>
            <div className="profile-card-stats">{[[t.cardMetricOneLabel, ...t.impacts[0]], [t.cardMetricTwoLabel, ...t.impacts[1]]].map(([label, metric, text]) => <div className="profile-card-stat" key={label}><strong>{label}</strong><span><b>{metric}</b>{text}</span></div>)}</div>
          </div>
          <span className="card-star">✳</span>
        </aside>
      </section>

      <section className="impact-section section-wrap" aria-labelledby="impact-title">
        <div className="section-heading impact-heading"><p className="eyebrow">{t.impactLabel}</p><h2 id="impact-title">{t.impactTitle}</h2></div>
        <div className="impact-grid">{t.impacts.map(([metric, text], index) => <article className={`impact-item${index === t.impacts.length - 1 ? ' impact-item-featured' : ''}`} key={metric}><strong>{metric === '950 k€' ? <bdi dir="ltr">{metric}</bdi> : metric}</strong><p>{text}</p></article>)}</div>
      </section>

      <Cases t={t} language={language} />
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
          <div className="timeline">{t.jobs.map((job) => {
            const careerProjects = t.careerProjectGroups.find((group) => job.company.startsWith(group.title))
            return <article className="job" key={job.company}>
              <div className="job-date">{job.date}</div>
              <div className="job-content"><span className="timeline-dot" /><h3 className="employer-heading"><BrandLogo {...employerBrand(job.company)} label={job.company} className="employer-brand-logo" />{job.company}</h3><p className="job-title">{job.title}</p>
                <details className="job-overview"><summary>{t.experienceDetailsLabel}</summary><p className="job-description">{job.text}</p></details>
                {job.company.startsWith('Fujitsu') && <ProjectDetails groups={t.projectGroups} toggleLabel={t.projectsToggleLabel} roleLabel={t.projectRoleLabel} />}
                {careerProjects && <ProjectDetails groups={[careerProjects]} toggleLabel={t.careerProjectsToggleLabel} roleLabel={t.careerProjectRoleLabel} />}
              </div>
            </article>
          })}</div>
        </div>
      </section>

      <section className="credentials-section section-wrap" id="credentials">
        <div className="section-heading"><p className="eyebrow">{t.credentialsEyebrow}</p><h2>{t.credentialsTitle}</h2><p className="section-intro">{t.credentialsIntro}</p></div>
        <div className="credentials-grid"><div className="cert-list">{t.certs.map((cert) => <div className="cert-item" key={cert}><BrandLogo {...certificationBrand(cert)} className="cert-brand-logo" />{cert}</div>)}</div><div className="detail-cards"><article><p className="eyebrow">{t.education}</p><p className="detail-copy">{t.educationText.split('\n').map((line) => <span key={line}>{line}</span>)}</p></article><article><p className="eyebrow">{t.languages}</p><p className="detail-copy">{t.languageText.split('\n').map((line) => <span key={line}>{line}</span>)}</p></article><article><p className="eyebrow">{t.recognition}</p><p className="detail-copy">{t.recognitionText}</p></article></div></div>
      </section>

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
      <aside className="recruiter-assistant" onKeyDown={e => { if (e.key === "Escape") { setAssistantOpen(false); e.currentTarget.querySelector(".assistant-launcher").focus() } }}>
        {assistantOpen && <div className="assistant-panel" role="dialog" aria-modal="false" aria-labelledby="assistant-title"><div className="assistant-heading"><strong id="assistant-title">{t.assistantTitle}</strong><button type="button" onClick={() => setAssistantOpen(false)} aria-label={t.assistantClose}>×</button></div><p>{t.assistantPrompt}</p><form onSubmit={askAssistant}><input aria-label={t.assistantPlaceholder} autoFocus value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={t.assistantPlaceholder} required maxLength={500} /><button type="submit" disabled={assistantBusy}>{assistantBusy ? '…' : t.assistantSend}</button></form>{assistantAnswer && <p className="assistant-answer" role="status">{assistantAnswer}</p>}</div>}
        <button type="button" className="assistant-launcher" aria-expanded={assistantOpen} onClick={() => setAssistantOpen(!assistantOpen)}>{import.meta.env.VITE_RECRUITER_ASSISTANT_ENDPOINT ? t.assistantLauncher : t.assistantTitle}</button>
      </aside>
    </main>
  )
}
