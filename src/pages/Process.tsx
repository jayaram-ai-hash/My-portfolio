import { process } from '../content'
import { Link } from '../router'
export default function Process() {
  return <section><h2>How I work</h2><ol className="mb-8">{process.map(([t, d], i) => <li key={t} className="py-5 border-b border-[#E8E8E8]"><h3 className="text-2xl">{i + 1}. {t}</h3><p className="muted">{d}</p></li>)}</ol>
    <Link className="btn solid" to="/contact">Start a project</Link></section>
}
