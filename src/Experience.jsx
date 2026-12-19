import { useState } from 'react'
export function ProjectDetails({ groups, toggleLabel, roleLabel }) {
  const populated = (groups ?? []).map(group => ({
    ...group,
    projects: group.projects.filter(project => project.title.trim() && (project.role.trim() || project.description.trim()))
  })).filter(group => group.projects.length)
  if (!populated.length) return null
  return <details className="job-projects"><summary>{toggleLabel}</summary><div className="project-groups">{populated.map((group) => <section className="project-group" key={group.title}><h4>{group.title}</h4>{group.projects.map((project) => <details className="project-entry" key={project.title}><summary>{project.title}</summary><div className="project-entry-body"><p><strong>{roleLabel} :</strong> {project.role}</p><p>{project.description}</p></div></details>)}</section>)}</div></details>
}

export function BrandLogo({ slug, extension = 'svg', initials, label, className = '' }) {
  const [failed, setFailed] = useState(!slug)
  return <span className={`brand-logo ${className} ${failed ? 'brand-logo-fallback' : ''}`} aria-hidden="true" title={label}>
    {slug && !failed && <img src={`${import.meta.env.BASE_URL}logos/${slug}.${extension}`} alt="" loading="lazy" onError={() => setFailed(true)} />}
    {failed && <span aria-hidden="true">{initials}</span>}
  </span>
}
