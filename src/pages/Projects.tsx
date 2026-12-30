import { useEffect, useState } from 'react'
import { projects } from '../content'
export default function Projects() {
  const [cat, setCat] = useState('All'); const [q, setQ] = useState('')
  const [sel, setSel] = useState<(typeof projects)[number] | null>(null)
  useEffect(() => { const esc = (e: KeyboardEvent) => e.key === 'Escape' && setSel(null); addEventListener('keydown', esc); return () => removeEventListener('keydown', esc) }, [])
  const pub = projects.filter(p => p.published).sort((a, b) => Number(b.featured) - Number(a.featured))
  const shown = pub.filter(p => (cat === 'All' || p.category === cat) && p.title.toLowerCase().includes(q.toLowerCase()))
  return <section><h2>Projects</h2>
    <input placeholder="Search projects" aria-label="Search projects" value={q} onChange={e => setQ(e.target.value)} />
    <div className="flex gap-2 my-4 flex-wrap">{['All', ...new Set(pub.map(p => p.category))].map(c => <button key={c} className={`btn ${cat === c ? 'solid' : ''}`} onClick={() => setCat(c)}>{c}</button>)}</div>
    <div className="grid md:grid-cols-2 gap-5">{shown.map(p => <button key={p.title} onClick={() => setSel(p)} className="card overflow-hidden text-left">
      {p.image && <img className="aspect-video w-full object-cover" src={p.image} alt={p.title} loading="lazy" />}
      <div className="p-5"><h3 className="text-xl">{p.title}</h3><p className="muted">{p.category}</p></div></button>)}</div>
    {!shown.length && <p className="muted">No projects match. Try another search or category.</p>}
    {sel && <div className="fixed inset-0 z-50 bg-[#FAFAFA] overflow-auto p-6" role="dialog" aria-modal="true" aria-label={sel.title}>
      <button autoFocus className="btn" onClick={() => setSel(null)}>Close</button>
      <div className="max-w-2xl mx-auto mt-6 space-y-3">{sel.image && <img src={sel.image} alt={sel.title} />}<h2>{sel.title}</h2><p>{sel.text}</p><p className="muted">{[sel.role, sel.tech, sel.date].filter(Boolean).join(', ')}</p>
        {sel.live && <a className="btn mr-3" href={sel.live}>Visit site</a>}{sel.code && <a className="btn" href={sel.code}>Source code</a>}</div></div>}
  </section>
}
