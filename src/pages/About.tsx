import { site, stats } from '../content'
import { Link } from '../router'
export default function About() {
  return <section><h2>About me</h2><div className="grid md:grid-cols-2 gap-8">
    {site.photo && <img className="rounded-2xl" src={site.photo} alt={site.name} />}
    <div className="space-y-4"><p className="text-xl">{site.about}</p><p>{site.philosophy}</p><p>{site.different}</p><p>{site.approach}</p>
      {site.cvUrl && <a className="btn" href={site.cvUrl} download>Download CV</a>}</div></div>
    <div className="flex flex-wrap gap-10 my-8">{stats.map(s => <p key={s.label}><b className="text-4xl">{s.value}</b><br />{s.label}</p>)}</div>
    <Link className="btn solid" to="/services">See services</Link></section>
}
