const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
const tokens = text => new Set(normalize(text).match(/[\p{L}\d]+/gu) || [])

// Match a known topic first. Otherwise rank published excerpts by rare shared terms.
export function searchProfile(t, question) {
  const q = normalize(question)
  if (/contact|e[- ]?mail|courriel|joindre|correo|reach out|تواصل|بريد/.test(q)) return t.emailAddress
  if (/langue|language|idioma|لغات|لغة/.test(q)) return t.languageText
  if (/\bformation\b|diplome|education|estudios|formacion|تعليم|دراس/.test(q)) return t.educationText
  if (/certif|شهاد/.test(q)) {
    const topic = q.match(/\b(aws|azure|microsoft|finops|togaf|claude|cisco|citrix|itil)\b/)
    return t.certs.filter(c => !topic || normalize(c).includes(topic[1])).join('\n') || t.noMatch
  }
  if (/economies|savings|ahorros|وفورات|resultats|impact|logros|انجاز/.test(q)) {
    const subject = q.match(/\b(sql|azure)\b/)
    return t.impacts.map(pair => pair.join(' — ')).filter(line =>
      !subject || normalize(line).includes(subject[1])).slice(0,4).join('\n\n') || t.noMatch
  }
  if (/poste actuel|current role|puesto actual|منصب (?:ال)?حالي/.test(q)) return t.jobs[0].company + ' · ' + t.jobs[0].title
  if (/based|localisation|base en|ou vit|ubicacion|يقيم/.test(q)) return t.based
  const lines = [
    ...t.impacts.map(pair => pair.join(' — ')),
    ...t.jobs.map(job => [job.company, job.title, job.date].join(' · ')),
    ...t.expertise.map(([, title, body]) => title + ' — ' + body),
    ...[...t.projectGroups, ...t.careerProjectGroups].flatMap(group =>
      group.projects.map(p => p.title + ' — ' + p.description)),
    ...t.certs
  ]
  const words = [...tokens(q)].filter(w => w.length >= 3 &&
    !/^(les|des|pour|the|que|est|sur|what|his|your|quel|quels|quelle|quelles|sont|avec|dans|son|ses|vous|and|has|con|los|las|alaeddine|najjar|experience|experiencia|خبرة)$/.test(w))
  const docs = lines.map(text => ({text, terms:tokens(text), score:0}))
  for (const word of words) {
    const matches = docs.filter(doc => doc.terms.has(word))
    const weight = Math.log((docs.length + 1) / (matches.length + 1))
    for (const doc of matches) doc.score += weight
  }
  const ranked = docs.filter(doc => doc.score > 0).sort((a,b) => b.score - a.score)
  if (ranked.length) return ranked.slice(0,2).map(doc => doc.text).join('\n\n')
  if (/experience|experiencia|parcours|career|خبرة|مسيرة/.test(q)) return t.available + '\n' + t.experienceIntro
  if (/competences|skills|habilidades|مهارات/.test(q)) return t.expertise.map(item => item[1]).join('\n')
  return t.noMatch
}
