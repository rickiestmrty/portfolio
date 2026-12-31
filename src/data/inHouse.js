import { availabilityLabel } from './availability.js'

// Content of the In-house developer page: the pitch to US companies whose product is not software.
// The FAQ is also written into the page as FAQPage structured data, so keep answers plain text and true.

// work: slug of the project that backs the claim up.
export const problems = [
  {
    title: 'Bookings or orders are tracked by hand',
    text: 'My family’s guesthouse tracked bookings by hand until two families arrived for the same room. I built the system that now runs every booking there.',
    work: 'go-overbooked',
    linkLabel: 'See Go Overbooked',
  },
  {
    title: 'Your tools don’t talk to each other',
    text: 'I connect systems so nobody has to copy data between them. I have done it with Google Ads, Google Drive, Booking.com and Airbnb.',
    work: 'at-capacity',
    linkLabel: 'See At Capacity',
  },
  {
    title: 'You have several locations and no single view',
    text: 'I built review tracking that lets a business with many locations compare its branches in one place.',
    work: 'at-capacity',
    linkLabel: 'See At Capacity',
  },
  {
    title: 'The daily routine has too many steps',
    text: 'I worked with a team to turn a pharmacy’s special orders into one workflow, from confirming the order to sending it out with a driver.',
    work: 'myconsumables',
    linkLabel: 'See MyConsumables',
  },
]

export const fit = {
  good: [
    'Your main business is something other than software: a trade, a clinic, a pharmacy, a hotel, a warehouse, a shop.',
    'You run on spreadsheets, paper or tools that nearly do the job.',
    'You want one person who knows your business and stays, not a new agency for every project.',
  ],
  bad: ['Software is the product you sell.', 'You run an agency and need developers for client work.', 'You need someone for a few weeks.'],
}

export const faqs = [
  {
    question: 'What kind of company do you want to work for?',
    answer:
      'A US company that needs software but does not sell it. Home services, healthcare, pharmacy, hospitality, logistics, construction, manufacturing and retail are all good examples. I want to be the in-house developer who learns how the business runs and builds the systems behind it.',
  },
  {
    question: 'Can one developer handle all of our software?',
    answer:
      'For a company with no software team, one full stack developer is a good place to start. I built Go Overbooked, a property management system, as its only engineer: the app, the booking site, the database and the integrations. It has managed 2,000+ bookings and has 8 active accounts.',
  },
  {
    question: 'Are you a software developer or an IT support person?',
    answer:
      'I am a software developer. I build internal tools, connect the systems you already use, automate manual steps and keep it all running. If the role also covers everyday IT, tell me what is involved and we can see if it fits.',
  },
  {
    question: 'How do you work with a US team from the Philippines?',
    answer:
      'I work remotely from Cebu, Philippines. 9am in New York is 10pm for me in winter and 9pm in summer, so we agree on the hours I need to be online with your team before I start.',
  },
  {
    question: 'How can a US company hire a developer in the Philippines?',
    answer:
      'US companies usually do it through an employer of record or with an independent contractor agreement. Your accountant or lawyer can tell you which one suits your company. Either way, I am looking for full-time, long-term work.',
  },
  {
    question: 'What do you cost, and when can you start?',
    answer: `Use the “See my salary range” button at the top of this page. It shows my expected monthly range in US dollars and updates it as you describe the role. ${availabilityLabel}.`,
  },
]
