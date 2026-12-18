import { parseProjectGroups, readMarkdown as parseMarkdown, sections } from './contentUtils.js'

const mdFiles = import.meta.glob('../content/**/*.md', { query: '?raw', import: 'default', eager: true })
function readMarkdown(language, name) {
  const source = mdFiles[`../content/${language}/${name}.md`]
  return parseMarkdown(source, language, name)
}

function loadContent(language) {
  const profile = readMarkdown(language, 'profile').meta
  const impact = readMarkdown(language, 'impact')
  const expertise = readMarkdown(language, 'expertise')
  const experience = readMarkdown(language, 'experience')
  const credentials = readMarkdown(language, 'credentials')
  const community = readMarkdown(language, 'community').meta
  const fujitsuProjects = readMarkdown(language, 'fujitsu-projects')
  const careerProjects = readMarkdown(language, 'career-projects')
  const contact = readMarkdown(language, 'contact').meta
  const clean = (value) => value.replaceAll('**', '')
  const impactItems = sections(impact.body).map(({ title, lines }) => [title, lines])
  const expertiseItems = sections(expertise.body).map(({ title, lines }, index) => [String(index + 1).padStart(2, '0'), title, lines])
  const jobs = sections(experience.body).map(({ title: company, lines }) => {
    const [date = '', roles = '', ...description] = lines.split('\n').filter(Boolean)
    return { company, date, title: clean(roles), text: description.join(' ') }
  })
  const projectGroups = parseProjectGroups(fujitsuProjects.body)
  const careerProjectGroups = parseProjectGroups(careerProjects.body)
  const credentialSections = sections(credentials.body)
  const getCredential = (name) => credentialSections.find((section) => section.title === name)
  const certs = getCredential('Certifications').lines.split('\n').filter(Boolean).map((line) => line.replace(/^- /, ''))
  const credentialHeadings = {
    en: ['Education', 'Languages', 'Recognition'],
    fr: ['Formation', 'Langues', 'Distinction'],
    es: ['Formación', 'Idiomas', 'Reconocimientos'],
    ar: ['التعليم', 'اللغات', 'التقدير'],
  }
  const [educationHeading, languagesHeading, recognitionHeading] = credentialHeadings[language]
  const education = getCredential(educationHeading)
  const languages = getCredential(languagesHeading)
  const recognition = getCredential(recognitionHeading)
  return {
    ...profile, available: profile.badge, based: profile.location, heroLead: profile.lead, heroAccent: profile.accent,
    impactLabel: impact.meta.eyebrow, impactTitle: impact.meta.title, impacts: impactItems,
    expertiseEyebrow: expertise.meta.eyebrow, expertiseTitle: expertise.meta.title,
    expertiseIntro: expertise.meta.intro, expertise: expertiseItems,
    experienceEyebrow: experience.meta.eyebrow, experienceTitle: experience.meta.title,
    experienceIntro: experience.meta.intro, experienceDetailsLabel: experience.meta.detailsLabel, jobs,
    projectsToggleLabel: fujitsuProjects.meta.toggleLabel, projectRoleLabel: fujitsuProjects.meta.roleLabel, projectGroups,
    careerProjectsToggleLabel: careerProjects.meta.toggleLabel, careerProjectRoleLabel: careerProjects.meta.roleLabel, careerProjectGroups,
    credentialsEyebrow: credentials.meta.eyebrow, credentialsTitle: credentials.meta.title,
    certs, education: credentials.meta.educationLabel, educationText: education.lines.split('\n').map((line) => line.replace(/^- /, '')).join('\n'),
    credentialsIntro: credentials.meta.intro,
    languages: credentials.meta.languagesLabel, languageText: languages.lines.split('\n').map((line) => line.replace(/^- /, '')).join('\n'),
    recognition: credentials.meta.recognitionLabel, recognitionText: recognition.lines.replace(/^- /, ''),
    closingEyebrow: contact.eyebrow, closingTitle: contact.title, closingText: contact.text,
    email: contact.emailLabel, emailCta: contact.emailCta, emailAddress: contact.email, linkedin: contact.linkedinLabel, footer: contact.footer,
    telegramUrl: `https://t.me/${contact.telegramUsername}`, telegramLabel: contact.telegramLabel,
    shareLabel: contact.shareLabel, copyLinkLabel: contact.copyLinkLabel, copiedLabel: contact.copiedLabel,
    shareEyebrow: contact.shareEyebrow, shareTitle: contact.shareTitle, shareHelper: contact.shareHelper,
    communityEyebrow: community.eyebrow, communityTitle: community.title, communityIntro: community.intro,
    articleTitle: community.articleTitle, articleDate: community.articleDate, articleSource: community.articleSource,
    articleDescription: community.articleDescription, articleUrl: community.articleUrl,
    videosTitle: community.videosTitle, videoOneTitle: community.videoOneTitle, videoOneId: community.videoOneId,
    videoOneDuration: community.videoOneDuration, videoTwoTitle: community.videoTwoTitle, videoTwoId: community.videoTwoId,
    videoTwoDuration: community.videoTwoDuration, videoLinkLabel: community.videoLinkLabel, articleLinkLabel: community.articleLinkLabel,
  }
}

const copy = {
  en: {
    nav: ['About', 'Expertise', 'Architecture', 'Community', 'Experience', 'Credentials', 'Contact'],
    skipToContent: 'Skip to content',
    blogLabel: 'Blog',
    workEyebrow: 'REFERENCE ARCHITECTURES & TECHNICAL DEMONSTRATIONS',
    workTitle: 'Architecture decisions, made practical.',
    workIntro: 'Five technical walkthroughs with implementation notes and companion examples. These are reference architectures and demonstrations, not claims of client delivery.',
    workType: 'REFERENCE ARCHITECTURE · TECHNICAL DEMO',
    workArticleLabel: 'Read the article',
    workExampleLabel: 'Open GitHub example',
    workAdrLabel: 'Explore the architecture decision records',
    mainNav: 'Main navigation',
    languageSelection: 'Language selection',
    assistantTitle: 'Recruiter assistant', assistantClose: 'Close', assistantPrompt: 'Search this profile on your device. Your question stays in this tab.',
    topics: ['Current role', 'Savings', 'Certifications', 'Languages'],
    noMatch: 'No matching excerpt. Try a topic above or contact me.',
    assistantPlaceholder: 'Your question…', assistantSend: 'Ask',
    cv: 'Download CV',
    backTop: 'Back to top ↑',
  },
  fr: {
    nav: ['Profil', 'Expertise', 'Architecture', 'Communauté', 'Expérience', 'Certifications', 'Contact'],
    skipToContent: 'Aller au contenu',
    blogLabel: 'Blog',
    workEyebrow: 'ARCHITECTURES DE RÉFÉRENCE ET DÉMONSTRATIONS',
    workTitle: 'Des décisions d’architecture concrètes.',
    workIntro: 'Cinq parcours techniques avec des indications de mise en œuvre et des exemples associés. Ce sont des architectures de référence et des démonstrations, pas des réalisations client revendiquées.',
    workType: 'ARCHITECTURE DE RÉFÉRENCE · DÉMO TECHNIQUE',
    workArticleLabel: 'Lire l’article',
    workExampleLabel: 'Voir l’exemple GitHub',
    workAdrLabel: 'Consulter les décisions d’architecture',
    mainNav: 'Navigation principale',
    languageSelection: 'Choix de la langue',
    assistantTitle: 'Assistant recruteur', assistantClose: 'Fermer', assistantPrompt: 'Recherche dans mon portfolio. Ta question reste dans cet onglet.',
    topics: ['Poste actuel', 'Économies', 'Certifications', 'Langues'],
    noMatch: 'Aucun extrait trouvé. Essaie un thème ci-dessus ou contacte-moi.',
    assistantPlaceholder: 'Votre question…', assistantSend: 'Envoyer',
    cv: 'Télécharger le CV',
    backTop: 'Retour en haut ↑',
  },
  es: {
    backTop: "Volver arriba ↑",
    nav: ['Perfil', 'Especialidad', 'Arquitectura', 'Comunidad', 'Experiencia', 'Certificaciones', 'Contacto'],
    skipToContent: 'Saltar al contenido',
    blogLabel: 'Blog',
    workEyebrow: 'ARQUITECTURAS DE REFERENCIA Y DEMOSTRACIONES',
    workTitle: 'Decisiones de arquitectura aplicadas.',
    workIntro: 'Cinco recorridos técnicos con notas de implementación y ejemplos complementarios. Son arquitecturas de referencia y demostraciones, no proyectos de clientes presentados como realizados.',
    workType: 'ARQUITECTURA DE REFERENCIA · DEMOSTRACIÓN',
    workArticleLabel: 'Leer el artículo',
    workExampleLabel: 'Ver ejemplo en GitHub',
    workAdrLabel: 'Consultar las decisiones de arquitectura',
    mainNav: 'Navegación principal', languageSelection: 'Selección de idioma', cv: 'Descargar CV',
    assistantTitle: 'Asistente para selección', assistantClose: 'Cerrar', assistantPrompt: 'Busca en mi perfil. Tu pregunta se queda en esta pestaña.',
    topics: ['Puesto actual', 'Ahorros', 'Certificaciones', 'Idiomas'],
    noMatch: 'No hay coincidencias. Elige un tema o escríbeme.',
    assistantPlaceholder: 'Tu pregunta…', assistantSend: 'Enviar', assistantAsk: 'Preguntar',

  },
  ar: {
    backTop: "العودة إلى الأعلى ↑",
    nav: ['نبذة', 'الخبرة', 'الهندسة المعمارية', 'المجتمع', 'المسيرة المهنية', 'الشهادات', 'التواصل'],
    skipToContent: 'تجاوز إلى المحتوى',
    blogLabel: 'مدونة',
    workEyebrow: 'مراجع معمارية وعروض تقنية',
    workTitle: 'قرارات معمارية قابلة للتطبيق.',
    workIntro: 'خمسة شروحات تقنية تتضمن ملاحظات تنفيذية وأمثلة مرافقة. هذه مراجع معمارية وعروض تقنية وليست ادعاءات بتنفيذ مشاريع لعملاء.',
    workType: 'مرجع معماري · عرض تقني',
    workArticleLabel: 'اقرأ المقال',
    workExampleLabel: 'افتح مثال GitHub',
    workAdrLabel: 'استكشف سجلات القرارات المعمارية',
    mainNav: 'التنقل الرئيسي', languageSelection: 'اختيار اللغة', cv: 'تنزيل السيرة الذاتية PDF',
    assistantTitle: 'مساعد التوظيف', assistantClose: 'إغلاق', assistantPrompt: 'ابحث في ملفي المهني. يبقى سؤالك في علامة التبويب هذه.',
    topics: ['المنصب الحالي', 'الوفورات', 'الشهادات', 'اللغات'],
    noMatch: 'لم أجد نصاً مطابقاً. اختر موضوعاً أو تواصل معي.',
    assistantPlaceholder: 'اكتب سؤالك…', assistantSend: 'إرسال', assistantAsk: 'اسأل',

  },
}


const featuredWork = [
  {
    title: 'Building an Azure Landing Zone with Terraform',
    description: {
      en: 'A governed Azure platform blueprint covering management groups, policy, federated CI identity, remote state, and safe promotion. The linked Terraform is an audit-only learning sample, not a complete landing zone.',
      fr: 'Une architecture de plateforme Azure gouvernée : groupes de gestion, stratégies, identité fédérée pour la CI, état distant et promotion contrôlée. Le Terraform lié est un exemple pédagogique en mode audit, pas une landing zone complète.',
      es: 'Una arquitectura de plataforma Azure gobernada: grupos de administración, directivas, identidad federada para CI, estado remoto y promoción segura. El Terraform enlazado es una muestra educativa de auditoría, no una landing zone completa.',
      ar: 'مرجع لمنصة Azure محكومة يشمل مجموعات الإدارة والسياسات وهوية CI الاتحادية والحالة البعيدة والترقية الآمنة. مثال Terraform المرتبط تعليمي للتدقيق فقط وليس منطقة هبوط كاملة.',
    },
    article: 'https://blog.alaeddinenajjar.com/architecture/azure/2026/11/19/building-azure-landing-zone-terraform/',
    example: 'https://github.com/alain-cloud/blog/tree/main/examples/terraform-landing-zone',
  },
  {
    title: 'Azure FinOps: Finding and Removing Wasted Resources',
    description: {
      en: 'An evidence-first process to find idle resources, verify owners, prioritize reversible cleanup, and measure outcomes with Azure inventory and cost data.',
      fr: 'Une démarche fondée sur les preuves pour repérer les ressources inutilisées, valider leurs propriétaires, prioriser un nettoyage réversible et mesurer les résultats.',
      es: 'Un proceso basado en evidencias para detectar recursos inactivos, confirmar responsables, priorizar una limpieza reversible y medir los resultados.',
      ar: 'منهج قائم على الأدلة لاكتشاف الموارد الخاملة والتحقق من مالكيها وترتيب عمليات تنظيف قابلة للتراجع وقياس النتائج.',
    },
    article: 'https://blog.alaeddinenajjar.com/finops/azure/2026/11/19/azure-finops-find-remove-wasted-resources/',
    example: 'https://github.com/alain-cloud/blog/tree/main/examples/finops-waste',
  },
  {
    title: 'Designing Enterprise Disaster Recovery on Azure',
    description: {
      en: 'A service-oriented recovery design tying RTO and RPO to dependencies, identity, network, data protection, operations, and tested failback.',
      fr: 'Une stratégie de reprise orientée services, reliant RTO et RPO aux dépendances, à l’identité, au réseau, à la protection des données, aux opérations et au retour testé.',
      es: 'Un diseño de recuperación orientado a servicios que relaciona RTO y RPO con dependencias, identidad, red, protección de datos, operaciones y retorno probado.',
      ar: 'تصميم للتعافي يربط أهداف RTO وRPO بالتبعيات والهوية والشبكة وحماية البيانات والعمليات واختبار العودة.',
    },
    article: 'https://blog.alaeddinenajjar.com/reliability/azure/2026/11/19/designing-enterprise-disaster-recovery-azure/',
    example: 'https://github.com/alain-cloud/blog/tree/main/examples/enterprise-disaster-recovery',
  },
  {
    title: 'Zero Trust Architecture: From VPN to ZTNA',
    description: {
      en: 'A gradual migration pattern from broad VPN trust to application-specific access based on identity, device posture, segmentation, telemetry, and rollback.',
      fr: 'Un parcours de migration progressif du VPN à large périmètre vers des accès par application fondés sur l’identité, la posture des appareils, la segmentation, la télémétrie et le retour arrière.',
      es: 'Una migración gradual desde la confianza amplia de VPN hacia accesos por aplicación basados en identidad, estado del dispositivo, segmentación, telemetría y reversión.',
      ar: 'مسار تدريجي للانتقال من الثقة الواسعة عبر VPN إلى وصول خاص بالتطبيقات يعتمد على الهوية وحالة الجهاز والتقسيم والقياس وإمكانية التراجع.',
    },
    article: 'https://blog.alaeddinenajjar.com/security/identity/2026/11/19/zero-trust-from-vpn-to-ztna/',
    example: 'https://github.com/alain-cloud/blog/tree/main/examples/zero-trust-ztna',
  },
  {
    title: 'My AI-Assisted Cloud Engineering Workflow',
    description: {
      en: 'A human-governed workflow for AI-assisted cloud engineering with explicit context boundaries, secret protection, code review, and executable validation.',
      fr: 'Un flux de travail encadré par l’humain pour l’ingénierie cloud assistée par IA : contexte maîtrisé, protection des secrets, revue du code et validations exécutables.',
      es: 'Un flujo de ingeniería cloud asistido por IA y supervisado por personas: contexto delimitado, protección de secretos, revisión de código y validaciones ejecutables.',
      ar: 'سير عمل لهندسة السحابة بمساعدة الذكاء الاصطناعي وتحت إشراف بشري، مع ضبط السياق وحماية الأسرار ومراجعة الشيفرة والتحقق القابل للتنفيذ.',
    },
    article: 'https://blog.alaeddinenajjar.com/engineering/cloud/2026/11/19/my-ai-assisted-cloud-engineering-workflow/',
    example: 'https://github.com/alain-cloud/blog/tree/main/examples/ai-cloud-engineering',
  },
]

export function profile(language) {
  return { work: featuredWork.map(item => ({ ...item, description: item.description[language] })), ...copy[language], ...loadContent(language) }
}
