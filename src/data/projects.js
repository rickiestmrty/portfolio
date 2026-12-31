import goOverbookedLogo from '../../assets/gooverbooked_logo.png'
import atCapacityLogo from '../../assets/atcapacity_logo.png'
import derderArsolonLogo from '../../assets/derder-arsolon_logo.webp'
import evstreamLogo from '../../assets/evstream_logo.svg'
import myConsumablesLogo from '../../assets/myconsumables_lgo.svg'

// Work shown in the sidebar, dashboard and profile. Add a new entry here to add a nav item and a page.
// color: CSS variable used for the project's page background and its dashboard squares.
// start/end: ISO dates (yyyy-mm-dd) from the resume. end: null means "present". start: null hides it from the activity grid.
// since: true shows ongoing work as 'Since Jun 2026' instead of 'Jun 2026 – Present'.
// tagline, role, stack: shown on the dashboard work cards.
// study: the Problem / What I built / Result block under each demo. A value starting with 'TODO' is a fact still to fill in.
// industry: name of the project's row under "Industries I've worked with" on the dashboard.
// highlight: one plain sentence about the work. Not shown at the moment.
// metrics: optional production numbers for the dashboard. Go Overbooked's are also in its study.result below, goOverbooked.js,
// inHouse.js and pages.js. Change them all together.
// repo: public repo URL. null hides the "View code" link.
// engagement: key of `engagements` below (null hides the tag). Order of this list is the order everywhere (sidebar, cards, profile),
// so the main job comes first and work done alongside it follows.
export const projects = [
  {
    slug: 'at-capacity',
    name: 'At Capacity',
    logo: atCapacityLogo,
    color: '--brand-at-capacity',
    tagline: 'Ad automation that pauses Google Ads when a business is too busy to take new work.',
    industry: 'Enterprise Software',
    highlight: 'Built software that pauses ads when a business is fully booked.',
    role: 'Full Stack Engineer',
    engagement: 'full-time',
    stack: ['Vue.js', 'Vuetify', 'Tiptap', 'ASP.NET Core', 'SQL Server', 'Azure Functions', 'SignalR', 'Cloudflare', 'Google Ads API'],
    start: '2023-07-01',
    end: null,
    study: {
      problem: 'Agencies run Google Ads for many client accounts at once. Each account has to be onboarded, its reviews and errors watched, and its ad spend kept in step with its budget.',
      built: 'Full stack across Vue and .NET. I built the onboarding wizard with Google Drive storage, reputation tracking across multiple Google Business Profile locations, a SignalR notification center and a settings redesign on the company design system. Now building Belay, which pauses ads when a budget is cut.',
      result: '15+ accounts onboarded, with client files kept in the company’s Google Drive. Agencies manage all their client accounts in one place, multi-location customers can compare each branch’s reviews, and Belay opens a new product line for the company.',
      repo: null,
    },
  },
  {
    slug: 'myconsumables',
    name: 'MyConsumables',
    logo: myConsumablesLogo,
    color: '--brand-myconsumables',
    tagline: 'A healthcare platform for pharmacies serving NDIS and Support at Home participants.',
    industry: 'Commerce',
    highlight: 'Making special orders simple for a pharmacy.',
    role: 'Full Stack Engineer',
    engagement: 'freelance',
    stack: ['Next.js', 'TypeScript', 'MUI', 'Express', 'PostgreSQL', 'Drizzle', 'AWS'],
    start: '2026-06-01',
    end: '2026-10-01',
    study: {
      problem: 'Pharmacies that serve NDIS and Support at Home participants need their daily routine, special orders included, in software that is simple to use and hard to break.',
      built: 'Joined as a freelance full stack engineer in June 2026. I worked with a cross-functional team to turn the pharmacy’s daily routine into software, starting with special orders.',
      result: 'Special orders was built by the time I finished in October 2026. It had not gone live yet, so there are no usage numbers.',
      repo: null,
    },
  },
  {
    slug: 'derder-arsolon-dental',
    name: 'Derder Arsolon Dental',
    logo: derderArsolonLogo,
    color: '--brand-derder-arsolon',
    tagline: 'The landing page for a family dental clinic with six branches, with booking built in.',
    industry: 'Dental Clinic',
    highlight: 'Gave a six-branch dental clinic one clear way to take appointment requests.',
    role: 'Web Developer',
    engagement: 'freelance',
    stack: ['JavaScript', 'Vercel'],
    start: '2026-07-10',
    end: '2026-12-13',
    study: {
      problem: 'The clinic has six branches and accepts 13 health cards, and patients book by message. Before staff can confirm a visit, they need to know the treatment, the branch and the card to check.',
      built: 'The clinic’s landing page, from design to launch, with a two-step appointment request that asks for those details and writes the message for the patient. I also set it up to be found in local searches, and to show which buttons and branches patients choose.',
      result: 'Live for all six branches. Each request made through the form arrives with the treatment, name, mobile number, branch and health card in one message, and the page stores none of it.',
      repo: null,
    },
  },
  {
    slug: 'go-overbooked',
    name: 'Go Overbooked',
    logo: goOverbookedLogo,
    color: '--brand-go-overbooked',
    tagline: 'A property management system that puts every booking channel for a 3 to 20 room guesthouse on one calendar, with payments, receipts and guest messages.',
    industry: 'Hospitality',
    highlight: 'Founded a SaaS that has managed 2,000+ bookings.',
    role: 'Founder & Full Stack Engineer',
    engagement: 'founder',
    stack: ['Vue.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Express', 'PrimeVue', 'Pinia', 'Auth0', 'Vercel'],
    start: '2025-06-01',
    end: null,
    since: true,
    metrics: {
      items: [
        { value: '2,000+', label: 'bookings managed' },
        { value: '8', label: 'active accounts' },
      ],
    },
    study: {
      problem: 'My family’s 11-room guesthouse on Bantayan Island took bookings from Booking.com, Agoda, walk-ins and Facebook Messenger, all tracked by hand. In Holy Week 2023, two families arrived for the same room, both paid and confirmed. Every PMS on the market was built for 200-room hotels and cost more per month than we charged for a night.',
      built: 'The whole system across four repos: the Vue 3 and TypeScript PMS app, a guest booking engine, a Node and Express partner API, and the marketing site, on Supabase with 121 SQL migrations, 20 edge functions and scheduled jobs. I wrote about 590 of the 600 commits, and I also run product, sales, marketing and support.',
      result: '2,000+ bookings managed and 8 active accounts. It still runs every booking at our guesthouse.',
      repo: null,
    },
  },
  {
    slug: 'evstream',
    name: 'EVStream',
    logo: evstreamLogo,
    color: '--ev-bg',
    tagline: 'Betting intelligence that tracks live odds across Australian bookmakers to find the best price.',
    industry: 'Sports Betting',
    highlight: 'Put 10+ bookmakers’ odds in one app.',
    role: 'Full Stack Engineer',
    engagement: 'freelance',
    stack: ['React.js', '.NET', 'GraphQL', 'Supabase'],
    start: '2022-07-01',
    end: '2023-06-30',
    study: {
      problem: 'The same runner is priced differently across Australian bookmakers and the prices keep moving, so punters struggle to see the best one.',
      built: 'Integrated 10+ bookmakers into the platform so the app ran better, and made UI changes for a smoother user experience.',
      // I left before the app launched, so there are no launch numbers.
      result: 'Delivered the bookmaker integrations and UI improvements for the pre-launch build. I moved on before the public launch.',
      repo: null,
    },
  },
]

// How each piece of work relates to the main job. rank decides which color wins on the activity grid
// when two overlap, so the main job always reads as the primary line of work.
export const engagements = {
  'full-time': { label: 'Full-time', rank: 0 },
  freelance: { label: 'Freelance', rank: 1 },
  founder: { label: 'Own product', rank: 2 },
}

export const engagementLabel = (p) => engagements[p.engagement]?.label ?? null

export const findProject = (slug) => projects.find((p) => p.slug === slug)
