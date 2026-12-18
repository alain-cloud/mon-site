const headings = { fr: 'Études de cas', en: 'Case studies', es: 'Casos prácticos', ar: 'دراسات حالة' }

export default function Cases({ t, language }) {
  const projects = t.projectGroups.flatMap(group => group.projects)
  const selected = [/SQL/i, /FinOps/i].map(pattern => projects.find(p => pattern.test(p.title)))
  return <section className="cases section-wrap" aria-labelledby="cases-heading">
    <h2 id="cases-heading">{headings[language]}</h2>
    {selected.map(project => project && <details key={project.title}>
      <summary>{project.title}</summary>
      <p><strong>{t.projectRoleLabel} · </strong>{project.role}</p>
      <p>{project.description}</p>
    </details>)}
  </section>
}
