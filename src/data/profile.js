import mePhoto from '../../assets/me-avatar.webp'
import meCutout from '../../assets/me-cutout.webp'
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
  // Same photo without the background, cropped at the chest. Stands in front of the cards in the dashboard hero.
  cutout: { src: meCutout, width: 1143, height: 900 },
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
