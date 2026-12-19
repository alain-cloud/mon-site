const headings = { fr: 'Études de cas', en: 'Case studies', es: 'Casos prácticos', ar: 'دراسات حالة' }

export default function Cases({ t, language, s }) {
  const projects = t.projectGroups.flatMap(group => group.projects.map(p=>({...p,context:group.title})))
  const selected = [/SQL/i, /FinOps/i, /PCI|SWIFT|conform|cumplimiento|امتثال/i, /FortiSASE/i]
    .map(pattern=>projects.find(p=>pattern.test(p.title))).filter(Boolean)
  return <section className="cases section-wrap" id="cases" aria-labelledby="cases-heading">
    <h2 id="cases-heading">{headings[language]}</h2>
    {selected.map(project => <details key={project.title}>
      <summary>{project.title}</summary>
      <p><strong>{s.context} · </strong>{project.context}</p>
      <p><strong>{t.projectRoleLabel} · </strong>{project.role}</p>
      <p><strong>{s.delivery} · </strong>{project.description}</p>
      <a href="#outcomes">{s.results} ↑</a>
    </details>)}
  </section>
}
