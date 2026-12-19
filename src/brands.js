const employerBrands = [
  { match: 'Fujitsu', slug: 'fujitsu-color', initials: 'F' },
  { match: 'Desjardins', slug: 'desjardins', initials: 'D' },
  { match: 'Cortex', slug: 'cortex', extension: 'png', initials: 'CGH' },
  { match: 'Lumenpulse', slug: 'lumen', initials: 'LP' },
  { match: 'CA Technologies', slug: 'ca', initials: 'CA' },
  { match: 'Sopra HR Software', slug: 'sopra', initials: 'S' },
  { match: 'Orange Business Services', slug: 'orange-business', initials: 'O' },
  { match: 'Dell Technologies', slug: 'dell-technologies', initials: 'D' },
  { match: 'Manzini Communication', slug: 'manzini', extension: 'png', initials: 'MC' },
  { match: 'Groupe Beneteau', slug: 'beneteau', initials: 'B' },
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
