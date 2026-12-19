const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
const tokens = text => new Set(normalize(text).match(/[\p{L}\d]+/gu) || [])

// Match a known topic first. Otherwise rank published excerpts by rare shared terms.
export function searchProfile(t, question) {
  const q = normalize(question).replace(/[\p{L}]+/gu,correct)
    .replace(/badges?|accreditations?|credenciales|اعتمادات/g,'certifications')
    .replace(/reductions? de couts|cost cuts|ahorro de costes|توفير/g,'savings')
  if (/where.*based|ou.*resid|ou.*base|donde.*resid|اين تقيم/.test(q)) return t.based
  if (/current (role|position)|poste actuel|puesto actual|منصب (?:ال)?حالي/.test(q)) return t.jobs[0].company + ' · ' + t.jobs[0].title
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
  const employer=t.jobs.find(j=>q.includes(normalize(j.company.split(' · ')[0])))
  if(employer) return employer.company+' — '+employer.text
  const topic=Object.keys(aliases).find(key=>mentions(q,key))
  if(topic && !/certif/.test(q)){
    const row=evidence(t,topic).find(item=>item.id.startsWith('job-'))
    if(row){
      const job=t.jobs[Number(row.id.slice(4))]
      if(mentions(job.text,topic))return job.company+' — '+job.text
    }
  }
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

const vocabulary = 'azure aws finops terraform microsoft certifications certification certificaciones certificates savings economies ahorros langues idiomas languages contact leadership architecture experience شهادات اقتصاديات لغات'.split(' ')
function correct(word) {
  if (word.length<5 || vocabulary.includes(word)) return word
  const remove = (s,i)=>s.slice(0,i)+s.slice(i+1)
  return vocabulary.find(term=>{
    if (Math.abs(term.length-word.length)>1) return false
    for(let i=0;i<Math.max(term.length,word.length);i++){
      if (remove(term,i)===word || remove(word,i)===term || remove(term,i)===remove(word,i)) return true
      if (word.slice(0,i)+word[i+1]+word[i]+word.slice(i+2)===term) return true
    }
    return false
  }) || word
}

const aliases = {
  AWS:['amazon web services'], IAM:['identity and access management','gestion des identites','gestion de identidades','ادارة الهويات'],
  Security:['security','cybersecurity','securite','cybersecurite','seguridad','ciberseguridad','الامن','امن'],
  Cloud:['nube','سحابة','السحابة','السحابية'],Leadership:['leadership','direction','liderazgo','قيادة','القيادة'],
  Architecture:['arquitectura','هندسة','الهندسة'], Kubernetes:['k8s'], Terraform:['terraform'],
  'Active Directory':['active directory','azure ad'],FinOps:['finops','cost optimization','optimisation des couts','optimizacion de costes','تحسين التكاليف'],
  'SQL Server':['sql server'], MFA:['multi factor authentication','multifactor authentication'],
  GCP:['google cloud'], 'CI/CD':['ci cd'], 'Zero Trust':['zero trust']
}
const skills=[...new Set([...Object.keys(aliases),...'Azure Docker Python Java SQL GitHub Linux Citrix TOGAF ITIL DevOps Agile Scrum SOC SIEM VMware Ansible SAP Oracle GitLab Jenkins OpenShift PowerShell Cisco Salesforce React JavaScript TypeScript COBIT ITSM RBAC ABAC Zscaler FortiSASE ServiceNow Kubernetes SCCM MDT Exchange Rust Golang ISO'.split(' ')])]
function mentions(text,name){
  const words=' '+normalize(text).replace(/[^\p{L}\d]+/gu,' ')+' '
  return [name,...(aliases[name]||[])].some(term=>words.includes(' '+normalize(term)+' '))
}
function records(t){
  return [
    ...t.jobs.map((job,i)=>({
      id:'job-'+i,title:job.company,
      text:[job.title,job.text,...(i===0?t.projectGroups:t.careerProjectGroups.filter(g=>job.company.startsWith(g.title)))
        .flatMap(g=>g.projects.map(p=>[p.title,p.role,p.description].join(' ')))].join(' ')
    })),
    {id:'credentials',title:t.nav[5],text:t.certs.join(' ')},
    {id:'expertise',title:t.nav[1],text:t.expertise.flat().join(' ')},
    {id:'outcomes',title:t.impactLabel,text:t.impacts.flat().join(' ')}
  ]
}
export function evidence(t,name) {
  return records(t).filter(row=>mentions(row.text,name)).slice(0,2)
}
export function compareJob(t,text) {
  const result=[[],[]]
  for(const name of skills) if(mentions(text,name))result[evidence(t,name).length?0:1].push(name)
  return result
}
export function sourceLinks(t,answer){
  if(!answer || answer===t.noMatch)return []
  if(answer===t.emailAddress)return [{id:'contact',title:t.nav[6]}]
  if(answer===t.based)return [{id:'impact',title:t.nav[0]}]
  if([t.educationText,t.languageText].includes(answer))return [{id:'credentials',title:t.nav[5]}]
  const job=t.jobs.findIndex(j=>answer.startsWith(j.company))
  if(job>=0)return [{id:'job-'+job,title:t.jobs[job].company}]
  if(t.certs.some(cert=>answer.startsWith(cert)))return [{id:'credentials',title:t.nav[5]}]
  const parts=answer.split('\n').filter(Boolean).map(line=>line.split(/ — | · /)[0])
  const matches=records(t).filter(r=>parts.some(part=>r.text.includes(part)||r.title===part))
  return matches.length?matches.slice(0,3):[{id:'experience',title:t.nav[4]}]
}
