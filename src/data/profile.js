import mePhoto from '../../assets/me-avatar.webp'
import meBinary from '../../assets/me-binary.webp'
import meTwinkle from '../../assets/me-twinkle.webp'
import { availabilityLabel } from './availability'

export const profile = {
  name: 'Nestor Desabille',
  firstName: 'Nestor',
  initials: 'ND',
  email: 'nestordesabille4@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nestor-desabille-a17540226/',
  // Served from /public. Replace the placeholder file with the real resume, keep the name.
  resume: '/resume.pdf',
  resumeFileName: 'Nestor-Desabille-Resume.pdf',
  availability: `Open to full-time roles. ${availabilityLabel}.`,
  // Avatar image. Set to null to show the initials instead.
  photo: mePhoto,
  // Same photo without the background, cropped at the chest and drawn in 1s and 0s (scripts/binary-portrait.py). Stands in the dashboard hero.
  // twinkle: the same digits in solid dark, and how many there are across and down.
  cutout: { src: meBinary, width: 1344, height: 1054, twinkle: { src: meTwinkle, cols: 96, rows: 62 } },
  // Dashboard greeting. Taken from the resume.
  title: 'Full Stack Engineer',
  // What I want to be hired as. Shown above the dashboard headline.
  positioning: 'In-house software developer',
  location: 'Cebu, Philippines',
  experience: '4+ years',
  // Big line at the top of the dashboard: what I do and who it is for.
  headline: 'I turn messy business problems into working software.',
  summary: 'I’m an in-house developer for US companies whose main business isn’t software. You run the business. I build, connect and look after the systems it runs on.',
  education: [
    { degree: 'BS Computer Engineering', school: 'University of San Carlos', year: 2023 },
  ],
  // Skill groups on the profile page. Any project stack item not listed here shows under "Other".
  skillCategories: [
    { name: 'Frontend', skills: ['Vue.js', 'React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Vuetify', 'PrimeVue', 'Pinia', 'MUI', 'Tiptap'] },
    { name: 'Backend', skills: ['ASP.NET Core', '.NET', 'Express', 'GraphQL', 'SignalR', 'Google Ads API'] },
    { name: 'Database', skills: ['SQL Server', 'PostgreSQL', 'Supabase', 'Drizzle'] },
    { name: 'Cloud & Services', skills: ['AWS', 'Azure Functions', 'Cloudflare', 'Vercel', 'Auth0'] },
  ],
  // Fun facts on the profile page. label: short mono tag above the name. icon: gamepad | paddle | waves.
  hobbies: [
    { name: 'Dota 2', icon: 'gamepad', label: 'Gaming', note: 'Five-player strategy, tight coordination and a lot of patch notes.' },
    { name: 'Pickleball', icon: 'paddle', label: 'Sport', note: 'Fast rallies at the kitchen line. Easy to start, hard to put down.' },
    { name: 'Free Diving', icon: 'waves', label: 'Ocean', note: 'One breath, no tanks. Cebu has some of the best water for it.' },
  ],
}
