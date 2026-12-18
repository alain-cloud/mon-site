const employerBrands = [
  { match: 'Fujitsu', slug: 'fujitsu', initials: 'F' },
  { match: 'Desjardins', initials: 'D' },
  { match: 'Cortex', initials: 'CGH' },
  { match: 'Lumenpulse', initials: 'LP' },
  { match: 'CA Technologies', initials: 'CA' },
  { match: 'Sopra HR Software', initials: 'S' },
  { match: 'Orange Business Services', slug: 'orange', initials: 'O' },
  { match: 'Dell Technologies', slug: 'dell', initials: 'D' },
  { match: 'Printing & Packaging Solutions', initials: 'P&P' },
  { match: 'Groupe Beneteau', initials: 'B' },
]

export function employerBrand(company) {
  return employerBrands.find((brand) => company.startsWith(brand.match)) || { initials: company.slice(0, 2).toUpperCase() }
}

export function certificationBrand(cert) {
  if (/anthropic|claude/i.test(cert)) return { slug: 'anthropic', initials: 'A', label: 'Anthropic' }
  if (/microsoft|azure/i.test(cert) && !/citrix/i.test(cert)) return { slug: 'microsoft', initials: 'MS', label: 'Microsoft' }
  if (/dell/i.test(cert)) return { slug: 'dell', initials: 'D', label: 'Dell Technologies' }
  if (/linux foundation|finops/i.test(cert)) return { slug: 'linuxfoundation', initials: 'LF', label: 'The Linux Foundation' }
  if (/amazon web services|\baws\b/i.test(cert)) return { slug: 'amazonaws', initials: 'AWS', label: 'Amazon Web Services' }
  if (/citrix/i.test(cert)) return { slug: 'citrix', initials: 'C', label: 'Citrix' }
  if (/cisco|\bccna\b/i.test(cert)) return { slug: 'cisco', initials: 'C', label: 'Cisco' }
  if (/xm cyber/i.test(cert)) return { initials: 'XM', label: 'XM Cyber' }
  if (/open group|togaf/i.test(cert)) return { initials: 'OG', label: 'The Open Group' }
  if (/exin|\bitil\b/i.test(cert)) return { initials: 'EX', label: 'EXIN' }
  return { initials: cert.slice(0, 2).toUpperCase(), label: cert }
}
