import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { site } from './content'
import { Link, usePath } from './router'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Process from './pages/Process'
import Contact from './Contact'

const pages: Record<string, () => JSX.Element> = { '/': Home, '/about': About, '/services': Services, '/projects': Projects, '/skills': Skills, '/process': Process, '/contact': Contact }
const links = ['About', 'Services', 'Projects', 'Skills', 'Process', 'Contact']

export default function App() {
  const path = usePath(); const [open, setOpen] = useState(false)
  const Page = pages[path]
  useEffect(() => { setOpen(false); document.title = path === '/' || !Page ? site.seoTitle || `${site.name} | Digital Freelancer` : `${path[1].toUpperCase() + path.slice(2)} | ${site.name}` }, [path])
  return <>
    <nav className="sticky top-0 z-30 flex flex-wrap items-center justify-between px-5 py-4 bg-[#FAFAFA]/90 backdrop-blur border-b border-[#E8E8E8]">
      <Link to="/" aria-label={`${site.name}, home`}><b className="text-xl">JK</b></Link>
      <button className="md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      <div className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-4 pt-4 md:flex md:w-auto md:flex-row md:pt-0`}>
        {links.map(l => { const to = '/' + l.toLowerCase(); return <Link key={l} to={to} aria-current={path === to ? 'page' : undefined} style={{ color: path === to ? 'var(--a)' : undefined }}>{l}</Link> })}
      </div>
    </nav>
    <motion.main key={path} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {Page ? <Page /> : <section><h2>Page not found</h2><Link className="btn" to="/">Go home</Link></section>}
    </motion.main>
    <footer className="text-center muted py-8">© {new Date().getFullYear()} {site.name}</footer>
  </>
}
