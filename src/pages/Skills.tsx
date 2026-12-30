import { skills, testimonials } from '../content'
import { Link } from '../router'
export default function Skills() {
  const list = Object.entries(skills).filter(([, v]) => v.length)
  return <section><h2>Skills</h2>{!list.length && <p className="muted">Skills are being added.</p>}
    <div className="grid sm:grid-cols-2 gap-6 mb-8">{list.map(([k, v]) => <div key={k}><h3>{k}</h3><p className="muted">{v.join(', ')}</p></div>)}</div>
    {testimonials.map(t => <blockquote key={t.name} className="mb-6"><p>{t.review}</p><footer className="muted">{t.name}, {t.company}</footer></blockquote>)}
    <Link className="btn solid" to="/process">How I work</Link></section>
}
