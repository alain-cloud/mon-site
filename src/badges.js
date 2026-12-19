// Public issuer pages describe credentials, not personal verification records.
const badges = new Map([
  ['Claude Certified Architect – Foundations (CCAR-F) · Anthropic', { file: 'claude-foundations.png', source: 'https://www.credly.com/org/anthropic/badge/claude-certified-architect-foundations' }],
  ['Microsoft Certified: DevOps Engineer Expert · Microsoft', { file: 'azure-sa.svg', source: 'https://learn.microsoft.com/en-us/credentials/certifications/devops-engineer/' }],
  ['Microsoft Certified: AI Transformation Leader · Microsoft', { file: 'ai-leader.svg', source: 'https://learn.microsoft.com/en-us/credentials/certifications/ai-transformation-leader/' }],
  ['Microsoft Certified: Azure AI Apps and Agents Developer Associate · Microsoft', { file: 'azure-admin.svg', source: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/' }],
  ['Claude Certified Architect - Professional · Anthropic', { file: 'claude.png', source: 'https://www.credly.com/org/anthropic/badge/claude-certified-architect-professional' }],
  ['Microsoft Certified: Azure Solutions Architect Expert · Microsoft', { file: 'azure-sa.svg', source: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/' }],
  ['XM Cyber CUE - Certified User Expert · XM Cyber', { file: 'cue.png', source: 'https://www.credly.com/org/xm-cyber/badge/xm-cyber-cue-certified-user-expert' }],
  ['XM Cyber CSP - Certified Sales Professional · XM Cyber', { file: 'csp.png', source: 'https://www.credly.com/org/xm-cyber/badge/xm-cyber-csp-certified-sales-professional' }],
  ['FinOps Certified Practitioner · The Linux Foundation', { file: 'finops.png', source: 'https://www.credly.com/org/the-linux-foundation/badge/finops-certified-practitioner.3' }],
  ['Microsoft Certified: Azure Administrator Associate · Microsoft', { file: 'azure-admin.svg', source: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/' }],
  ['AWS Certified Cloud Practitioner · Amazon Web Services', { file: 'aws-cp.png', source: 'https://www.credly.com/org/amazon-web-services/badge/aws-certified-cloud-practitioner' }],
  ['The Open Group Certified: TOGAF® 9 Foundation', { file: 'togaf-f.png', source: 'https://www.credly.com/org/the-open-group/badge/the-open-group-certified-togaf-9-foundation' }],
  ['The Open Group Certified: TOGAF® 9 Certified', { file: 'togaf-c.png', source: 'https://www.credly.com/org/the-open-group/badge/the-open-group-certified-togaf-9-certified' }],
  ['Citrix Certified Associate - Virtualization (CCA - V) · Citrix', { file: 'cca.png', source: 'https://www.credly.com/org/citrix/badge/citrix-certified-associate-virtualization-cca-v.6' }],
  ['AWS Certified Solutions Architect – Associate · Amazon Web Services', { file: 'aws-sa.png', source: 'https://www.credly.com/org/amazon-web-services/badge/aws-certified-solutions-architect-associate' }],
  ['Citrix Certified Sales Professional 2019 · Citrix', { file: 'sales.png', source: 'https://www.credly.com/org/citrix/badge/citrix-certified-sales-professional-2019' }],
  ['Virtual Apps and Desktops Service Integration with Microsoft Azure Certified (CC-VAD-MA) · Citrix', { file: 'vad-ma.png', source: 'https://www.credly.com/org/citrix/badge/virtual-apps-and-desktops-service-integration-with-microsoft-azure-certified-cc-vad-ma' }],
  ['Virtual Apps and Desktops Service on Citrix Cloud Certified (CC-VAD-CC) · Citrix', { file: 'vad-cc.png', source: 'https://www.credly.com/org/citrix/badge/virtual-apps-and-desktops-service-on-citrix-cloud-certified-cc-vad-cc' }],
  ['Citrix Certified Professional - Virtualization (CCP - V) · Citrix', { file: 'ccp.png', source: 'https://www.credly.com/org/citrix/badge/citrix-certified-professional-virtualization-ccp-v.5' }],
  ['ITIL® V3 Foundation Certificate in IT Service Management · EXIN', { file: 'exin.png', source: 'https://www.exin.com/itil/' }],
])

export function badgeFor(cert) {
  return badges.get(cert)
}
