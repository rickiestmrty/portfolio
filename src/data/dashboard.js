import bookingSite from '../../assets/go-overbooked/booking-site.webp'
import calendar from '../../assets/go-overbooked/calendar.webp'
import calendarMobile from '../../assets/go-overbooked/calendar-mobile.webp'
import { homeShot, siteUrl } from './derderArsolon'
import { links } from './goOverbooked'

// Text and pictures of the dashboard (the landing page).
// Names, logos, roles, dates and metrics are not repeated here. They come from projects.js.

export const heroText =
  'I’m an in-house developer for businesses whose primary business isn’t software. I build, connect, and maintain the systems that keep their operations running.'

// A real quote. Keep the wording exactly as it was given. point: the sentence that stands out.
// source: where a visitor can check it.
export const testimonial = {
  intro:
    'I had the pleasure of working with Nestor as his Product Manager at Full Scale, where he serves as a front-end developer on one of our client engagements.',
  point: 'Nestor is the kind of developer who delivers complete features, from planning through to shipping.',
  name: 'CJ Estrada',
  role: 'Product Manager',
  company: 'Full Scale & At Capacity',
  source: 'https://www.linkedin.com/in/nestor-desabille-a17540226/details/recommendations/?detailScreenTabIndex=0',
}

// One row per industry, in this order. The industry name is `industry` in projects.js.
// icon: the picture beside the industry name, a key of `icons` in IndustryIcon.vue.
// problem: what the business deals with. work: what I did about it. Keep both in step with `study` in projects.js.
// link: optional live site, shown next to the case study link.
// image: a real product screenshot. Without one, the row shows the project's working sample (see IndustryList.vue).
export const industries = [
  {
    slug: 'go-overbooked',
    icon: 'bed',
    flagship: true,
    problem:
      'Small guesthouses take bookings from Booking.com, Agoda, walk-ins and Facebook Messenger. Tracked by hand, the same room can get sold twice.',
    work: 'Founded and developed a SaaS platform for independent accommodation businesses to manage reservations, accept direct bookings and connect their distribution channels.',
    image: {
      src: bookingSite,
      width: 1280,
      height: 760,
      alt: 'Booking website of N & F Guest House, with photos of the building, its rooms and the view',
      caption: 'A guesthouse’s direct booking site, built with Go Overbooked',
    },
  },
  {
    slug: 'at-capacity',
    icon: 'building',
    problem:
      'Agencies run Google Ads for many client accounts at once. Each one has to be onboarded, its reviews and errors watched, and its ad spend kept in step with its budget.',
    work: 'Built the client onboarding wizard and the screens agencies use to manage all their client accounts in one place. Now building Belay, a new product line that pauses ads when a budget is cut. 15+ accounts onboarded.',
  },
  {
    slug: 'myconsumables',
    icon: 'bag',
    problem:
      'Pharmacies serving NDIS and Support at Home participants in Australia need their daily routine in software that is simple to use and hard to break.',
    work: 'Worked with a cross-functional team to turn that routine into software, starting with special orders.',
  },
  {
    slug: 'derder-arsolon-dental',
    icon: 'tooth',
    problem:
      'A dental clinic with six branches books patients by message. Staff need the treatment, the branch and the health card before they can confirm a visit.',
    work: 'Designed and built the clinic’s landing page, with a two-step appointment request that puts all of those details in one message.',
    link: { label: 'Visit the live site', href: siteUrl },
    image: {
      ...homeShot,
      caption: 'The clinic’s landing page, live for all six branches',
    },
  },
  {
    slug: 'evstream',
    icon: 'trophy',
    problem:
      'The same runner is priced differently across Australian bookmakers, and the prices keep moving, so the best one is hard to see.',
    work: 'Integrated 10+ bookmakers into one platform and improved the interface before its public launch.',
  },
]

export const featured = {
  slug: 'go-overbooked',
  title: 'Building software for the hospitality industry.',
  text: 'I founded Go Overbooked to help independent accommodation businesses manage reservations and build their direct booking presence without needing complicated hotel software.',
  demo: links.app,
  image: {
    src: calendar,
    width: 2160,
    height: 1252,
    mobile: { src: calendarMobile, width: 748, height: 1180 },
    alt: 'Go Overbooked calendar for August 2026, with each booking drawn as a colored bar across its nights and labeled with its room number',
    caption: 'The reservations calendar at my family’s guesthouse',
  },
  points: [
    {
      title: 'The problem',
      text: 'In Holy Week 2023, two families arrived at my family’s guesthouse for the same room. Both had paid. The software on the market was built for 200-room hotels.',
    },
    {
      title: 'Who uses it',
      text: 'Guesthouses and small hotels with 3 to 20 rooms, including ours. It still runs every booking there.',
    },
    {
      title: 'What it does',
      text: 'Puts every booking channel on one calendar, and handles payments, receipts and guest messages in the same place.',
    },
    {
      title: 'What I do',
      text: 'All of it. I designed the product, wrote about 590 of its 600 commits, and run sales, onboarding and support.',
    },
  ],
}

// Grouped in the order I work with a business. note: where I have done it, from the project pages.
export const capabilities = [
  {
    verb: 'Understand',
    skills: [{ name: 'Business process understanding', note: 'Go Overbooked started with a double booking at my family’s guesthouse.' }],
  },
  {
    verb: 'Build',
    skills: [
      { name: 'Full-stack development', note: 'The screens your staff use and everything behind them.' },
      { name: 'System architecture', note: 'Go Overbooked, designed end to end.' },
      { name: 'Database design', note: 'PostgreSQL and SQL Server.' },
    ],
  },
  {
    verb: 'Connect',
    skills: [
      { name: 'API integrations', note: 'Google Ads, Google Business Profile and 10+ bookmakers.' },
      { name: 'Third-party service integrations', note: 'Google Drive, booking channels, email and SMS.' },
    ],
  },
  {
    verb: 'Look after',
    skills: [{ name: 'Production maintenance and troubleshooting', note: 'At Capacity’s errors now show up in the app, not in deployment logs.' }],
  },
]

export const closing = {
  title: 'Have a business that needs better systems?',
  text: 'Let’s talk about what you’re trying to improve.',
}
