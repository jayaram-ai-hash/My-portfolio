// EDIT EVERYTHING HERE. Empty values are hidden on the site.
export const site = {
  name: 'Jayaram Kabirath',
  title: 'Digital Freelancer & Creative Problem Solver',
  available: true,
  maintenance: false,
  seoTitle: '',
  seoDescription: '',
  accent: '#b4530a',
  email: '',        // e.g. you@example.com
  whatsapp: '',     // country code + number, digits only
  cvUrl: '',        // put cv.pdf in /public, then '/cv.pdf'
  photo: '',        // put me.jpg in /public, then '/me.jpg'
  socials: [] as { label: string; url: string }[],
  about: '[Your introduction: who you are and what you do.]',
  philosophy: '[Your professional philosophy.]',
  different: '[What makes your work different.]',
  approach: '[How you approach problems.]',
}
export const stats: { label: string; value: number }[] = [] // real numbers only
// Set active: true only for services you really offer
export const services = [
  { title: 'Web Design', text: 'Layouts and visual design for websites.', features: ['Responsive design'], price: '', time: '', active: false },
  { title: 'Website Development', text: 'Building fast, mobile-ready websites.', features: ['Setup and launch'], price: '', time: '', active: false },
  { title: 'Social Media Design', text: 'Posts and graphics for social channels.', features: ['Templates'], price: '', time: '', active: false },
  { title: 'Custom Services', text: 'Something else? Describe it in the form.', features: [], price: '', time: '', active: false },
]
export const projects = [
  { title: 'DEMO: School Website', category: 'Web', text: 'Sample project. Replace with your own.', tech: 'React', role: '[Your role]', date: '', image: '', live: '', code: '', featured: false, published: true },
  { title: 'DEMO: Poster Series', category: 'Design', text: 'Sample project. Replace with your own.', tech: 'Figma', role: '[Your role]', date: '', image: '', live: '', code: '', featured: false, published: true },
]
export const skills: Record<string, string[]> = { Development: [], Design: [], Productivity: [], Marketing: [] }
export const testimonials: { name: string; company: string; review: string }[] = [] // genuine only
export const process = [
  ['Discovery', 'Understanding your goals.'], ['Planning', 'Choosing the right strategy.'],
  ['Design', 'Shaping the look and layout.'], ['Development', 'Building and testing.'], ['Delivery', 'Finishing and handing over.'],
]
