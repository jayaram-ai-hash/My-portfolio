import { site } from '../content'
import { Link } from '../router'
export default function Home() {
  return <section className="min-h-[75svh] flex flex-col justify-center">
    <p className="muted mb-4">{site.name}, independent digital freelancer in Nepal{site.available && <span className="block" style={{ color: 'var(--a)' }}>● Available for work</span>}</p>
    <h1 className="text-[clamp(2.4rem,9vw,6rem)] leading-none max-w-4xl">Turning Ideas Into Meaningful Digital Experiences.</h1>
    <p className="muted max-w-xl my-6 text-lg">I help individuals and businesses bring their ideas to life through thoughtful design and digital solutions.</p>
    <div className="flex flex-wrap gap-3"><Link className="btn solid" to="/projects">View projects</Link><Link className="btn" to="/contact">Contact me</Link></div>
  </section>
}
