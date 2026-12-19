const schools = [
  [/Samares/, 'samares.svg'],
  [/Tunis Carthage/, 'utc.png'],
  [/Maisonneuve/, 'maisonneuve.png'],
  [/McGill/, 'mcgill.png'],
]

export function Education({ title, text }) {
  return <article className="education">
    <h3 className="eyebrow">{title}</h3>
    <ul>{text.split('\n').map(line => {
      const match = line.match(/^(.+?) · (.+) \(([^()]+)\)$/)
      if (!match) return <li key={line}>{line}</li>
      const [, program, school, date] = match
      const logo = schools.find(([pattern]) => pattern.test(school))?.[1]
      return <li key={line}>
        <div className="education-meta">
          {logo && <img src={`/logos/${logo}`} loading="lazy" alt="" width="110" height="44" />}
          <bdi>{date}</bdi>
        </div>
        <strong>{program}</strong>
        <bdi>{school}</bdi>
      </li>
    })}</ul>
  </article>
}
