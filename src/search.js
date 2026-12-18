export function searchProfile(t, question) {
  const clean = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  const q = clean(question)
  if (/certif|شهاد/.test(q)) return t.certs.join(' · ')
  if (/langue|language|idioma|لغات/.test(q)) return t.languageText
  if (/contact|email|courriel|تواصل/.test(q)) return t.emailAddress
  const lines = [
    ...t.impacts.map(pair => pair.join(' — ')),
    ...t.jobs.map(job => [job.company, job.title, job.date].join(' · ')),
    ...t.expertise.map(([, title, body]) => title + ' — ' + body),
    ...[...t.projectGroups, ...t.careerProjectGroups].flatMap(group =>
      group.projects.map(p => p.title + ' — ' + p.description))
  ]
  const words = q.split(/[^\p{L}\d]+/u).filter(w => w.length >= 3 && !/^(les|des|pour|the|que|est|sur|what|his|your|quels|sont)$/.test(w))
  const score = line => words.filter(word => clean(line).includes(word)).length
  return lines.filter(score).sort((a,b) => score(b) - score(a)).slice(0,2).join('\n\n') || t.intro + ' ' + t.emailAddress
}
