import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App'
import Admin from './admin/Admin'
import { load } from './lib'
import { site } from './content'
import './styles.css'
async function boot() {
  const path = location.pathname.replace(/\/$/, '') || '/'
  if (path !== '/admin') await load(new URLSearchParams(location.search).has('preview') ? 'draft' : 'published').catch(() => {})
  document.title = site.seoTitle || `${site.name} | Digital Freelancer`
  if (site.seoDescription) document.querySelector('meta[name=description]')?.setAttribute('content', site.seoDescription)
  const page = path === '/admin' ? <Admin />
    : site.maintenance ? <main className="p-10"><h1 className="text-4xl">{site.name}</h1><p>Coming soon.</p></main> : <App />
  createRoot(document.getElementById('root')!).render(<MotionConfig reducedMotion="user"><div style={{ '--a': site.accent } as React.CSSProperties}>{page}</div></MotionConfig>)
}
boot()
