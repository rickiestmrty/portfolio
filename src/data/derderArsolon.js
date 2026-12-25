import home from '../../assets/derder-arsolon/home.webp'
import homePhone from '../../assets/derder-arsolon/home-phone.webp'
import appointmentRequest from '../../assets/derder-arsolon/appointment-request.webp'
import healthCards from '../../assets/derder-arsolon/health-cards.webp'
import branches from '../../assets/derder-arsolon/branches.webp'

// Real screenshots of derderarsolondentalclinic.com, used on the project page and the dashboard.
export const siteUrl = 'https://derderarsolondentalclinic.com/'

export const homeShot = {
  src: home,
  width: 2160,
  height: 1283,
  alt: 'Landing page of Derder Arsolon Dental Clinic: the clinic team under the headline “Expert dental care, when you need it”, with a Book Appointment button',
}

export const phoneShot = {
  src: homePhone,
  width: 640,
  height: 1386,
  alt: 'The same landing page on a phone, with the Book Appointment button within reach of the thumb',
}

export const details = [
  {
    title: 'Booking in two steps',
    text: 'Patients pick a treatment, then leave their name, number and branch. The page writes the message to the clinic for them.',
    image: { src: appointmentRequest, alt: 'Appointment form asking what the patient needs help with, with Toothache selected' },
  },
  {
    title: 'Health cards, answered up front',
    text: 'All 13 accepted cards are on the page, with the steps to get coverage checked before a visit.',
    image: { src: healthCards, alt: 'Health card section with three steps and the logos of 13 accepted cards' },
  },
  {
    title: 'Six branches, one page',
    text: 'Each branch has its address and a link to directions, so patients can go to the nearest one.',
    image: { src: branches, alt: 'Branch section with cards for Caloocan, Leoño, Concordia, Navotas, Valenzuela and Novaliches' },
  },
]
