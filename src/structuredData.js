import { profile } from './data/profile'
import { faqs } from './data/inHouse'
import { SITE_NAME } from './data/pages'

// schema.org data for one page. Search engines and AI crawlers read it to learn who the site is about.
// siteUrl: origin without a trailing slash, or '' when it is not known.
export function structuredData(path, siteUrl) {
  const personId = `${siteUrl}/#person`

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: profile.name,
    jobTitle: profile.title,
    description: profile.summary,
    ...(siteUrl && { url: `${siteUrl}/dashboard` }),
    address: { '@type': 'PostalAddress', addressLocality: 'Cebu', addressCountry: 'PH' },
    alumniOf: profile.education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
    knowsAbout: [
      'In-house software development',
      'Internal business tools',
      'Systems integration',
      'Workflow automation',
      ...profile.skillCategories.flatMap((c) => c.skills),
    ],
    sameAs: [profile.linkedin],
  }

  const graph = [person]
  if (path === '/dashboard') {
    graph.push({ '@type': 'WebSite', name: SITE_NAME, ...(siteUrl && { url: siteUrl }), about: { '@id': personId } })
  }
  if (path === '/profile') {
    graph.push({ '@type': 'ProfilePage', mainEntity: { '@id': personId } })
  }
  if (path === '/in-house-developer') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}
