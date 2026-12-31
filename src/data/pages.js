import { availabilityLabel } from './availability.js'

// Title and description per route. Read by the router (document title, Open Graph tags) and by
// scripts/prerender.js, which writes one index.html per route and lists every route in sitemap.xml.
// `unlisted: true` keeps a page out of sitemap.xml and out of search results (noindex).
export const SITE_NAME = 'Nestor Desabille'

const page = (label, description) => ({ title: `${label} | ${SITE_NAME}`, description })

export const pages = {
  '/dashboard': {
    title: `${SITE_NAME} | In-House Software Developer for US Companies`,
    description: `Full stack developer for US companies whose main business isn’t software. Internal tools, integrations and automation, remote from the Philippines.`,
  },
  '/in-house-developer': page(
    'In-House Developer for Non-Software Companies',
    'Hire one full-time developer to build, connect and look after your business systems. For US companies that need software but don’t sell it.',
  ),
  // Unlisted: reached only from "See my salary range" on the In-house developer page.
  '/hire-me': {
    ...page(
      'Hire me',
      `Describe the role and see my expected monthly salary range in USD. Full-time, remote from the Philippines. ${availabilityLabel}.`,
    ),
    unlisted: true,
  },
  '/profile': page(
    'Profile',
    'Experience, skills and education of Nestor Desabille, a full stack developer with 4+ years of building software for service businesses, pharmacies and guesthouses.',
  ),
  '/projects/at-capacity': page(
    'At Capacity',
    'Ad automation that pauses Google Ads when a business is too busy to take new work. Interactive demo and what I built.',
  ),
  '/projects/myconsumables': page(
    'MyConsumables',
    'A healthcare platform for pharmacies serving NDIS and Support at Home participants. Interactive special orders demo.',
  ),
  '/projects/derder-arsolon-dental': page(
    'Derder Arsolon Dental',
    'The landing page I designed and built for a family dental clinic with six branches, with booking built in. Screenshots, live site and case study.',
  ),
  '/projects/go-overbooked': page(
    'Go Overbooked',
    'A property management system I founded and built for 3 to 20 room guesthouses. 2,000+ bookings managed and 8 active accounts. Case study and interactive demo.',
  ),
  '/projects/evstream': page(
    'EVStream',
    'Betting intelligence that tracks live odds across Australian bookmakers to find the best price. Live odds board demo.',
  ),
}

// Any address without a page. Built as 404.html, which Vercel serves with a 404 status.
export const notFound = { ...page('Page not found', 'This page does not exist.'), unlisted: true }

export const pageFor = (path) => pages[path.replace(/\/+$/, '')] ?? notFound
