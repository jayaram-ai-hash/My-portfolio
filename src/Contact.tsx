import { useState, FormEvent } from 'react'
import { site, services } from './content'
import { db } from './lib'
const key = import.meta.env.VITE_WEB3FORMS_KEY
export default function Contact() {
  const [msg, setMsg] = useState(''); const [busy, setBusy] = useState(false)
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy) return; const form = e.currentTarget; setBusy(true); setMsg('')
    try {
      const body = new FormData(form)
      if (body.has('botcheck')) { setBusy(false); return }
      let ok = false
      if (db) { const f = (n: string) => String(body.get(n) ?? ''); ok = !(await db.from('inquiries').insert({ name: f('name'), email: f('email'), service: f('service'), budget: f('budget'), message: f('message') })).error }
      if (key) { body.append('access_key', key)
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body, signal: AbortSignal.timeout(15000) }).catch(e => { if (ok) return new Response('{}'); throw e })
      ok = (await r.json().catch(() => ({}))).success || ok }
      if (!ok) throw new Error()
      form.reset(); setMsg('Message sent.')
    } catch { setMsg('Message not sent. Check your connection and try again.') }
    setBusy(false)
  }
  return (<section id="contact"><h2>Let’s work together</h2>
    {key || db ? <form onSubmit={send} className="grid gap-3 max-w-xl">
      <input name="name" placeholder="Name" aria-label="Name" required />
      <input name="email" type="email" placeholder="Email" aria-label="Email" required />
      <select name="service" aria-label="Service">{services.filter(s => s.active).map(s => <option key={s.title}>{s.title}</option>)}<option>Other</option></select>
      <input name="budget" placeholder="Budget range (optional)" aria-label="Budget" />
      <textarea name="message" rows={5} placeholder="Describe your project" aria-label="Project description" required minLength={20} />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />
      <button className="btn solid" disabled={busy}>{busy ? 'Sending…' : 'Send message'}</button>
      <p role="status">{msg}</p>
    </form> : <p className="muted">The contact form isn’t set up yet.</p>}
    <div className="flex flex-wrap gap-3 mt-6">
      {site.email && <><a className="btn" href={`mailto:${site.email}`}>Email me</a><button className="btn" onClick={() => navigator.clipboard.writeText(site.email).then(() => setMsg('Email copied.'))}>Copy email</button></>}
      {site.whatsapp && <a className="btn" href={`https://wa.me/${site.whatsapp}`}>WhatsApp</a>}
      {site.socials.map(s => <a className="btn" key={s.url} href={s.url}>{s.label}</a>)}
    </div></section>)
}
