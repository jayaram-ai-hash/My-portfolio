import { services } from '../content'
import { Link } from '../router'
export default function Services() {
  const live = services.filter(s => s.active)
  return <section><h2>Services</h2>
    {!live.length && <p className="muted mb-6">Services are being added. Send a message to ask about your project.</p>}
    <div className="grid md:grid-cols-2 gap-5 mb-8">{live.map(s => <article key={s.title} className="card p-6 space-y-2">
      <h3 className="text-2xl">{s.title}</h3><p className="muted">{s.text}</p><p>{[...s.features, s.price, s.time].filter(Boolean).join(', ')}</p><Link className="underline" to="/contact">Ask about this</Link></article>)}</div>
    <Link className="btn solid" to="/projects">View projects</Link></section>
}
