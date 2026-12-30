import { useEffect, useState } from 'react'
import { db, defaults } from '../lib'
import Field from './Field'
export default function Admin() {
  const [user, setUser] = useState<boolean | null>(null)
  const [email, setEmail] = useState(''), [pass, setPass] = useState(''), [msg, setMsg] = useState('')
  const [data, setData] = useState<any>(null), [inbox, setInbox] = useState<any[]>([])
  useEffect(() => { if (!db) return
    db.auth.getSession().then(r => setUser(!!r.data.session))
    const { data: s } = db.auth.onAuthStateChange((_, x) => setUser(!!x))
    return () => s.subscription.unsubscribe() }, [])
  useEffect(() => { if (!user) return; (async () => {
    const { data: ok } = await db!.rpc('is_admin')
    if (!ok) return setMsg('This account is not an admin.')
    const { data: rows, error } = await db!.from('content').select()
    if (error) return setMsg('Could not load content. Reload to try again.')
    const row = rows.find(r => r.id === 'draft') ?? rows.find(r => r.id === 'published')
    setData({ ...defaults, ...row?.data, site: { ...defaults.site, ...row?.data?.site } })
    const q = await db!.from('inquiries').select().order('created_at', { ascending: false }).limit(20)
    setInbox(q.data ?? [])
  })() }, [user])
  async function save(id: string) {
    const { error } = await db!.from('content').upsert({ id, data })
    if (!error && id === 'published') await db!.from('content').upsert({ id: 'draft', data })
    setMsg(error ? 'Not saved. Try again.' : id === 'draft' ? 'Draft saved.' : 'Published.')
  }
  const wrap = 'max-w-2xl mx-auto p-5 space-y-4'
  if (!db) return <main className={wrap}>Admin is off until Supabase is configured. See README.md.</main>
  if (!user) return <main className={wrap}><h1 className="text-3xl">Admin sign in</h1>
    <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
    <input type="password" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)} />
    <button className="btn solid" onClick={async () => { const { error } = await db!.auth.signInWithPassword({ email, password: pass }); setMsg(error?.message ?? '') }}>Sign in</button><p role="status">{msg}</p></main>
  return <main className={wrap}><button className="underline" onClick={() => db!.auth.signOut()}>Sign out</button>
    {data ? <>
      <p>Projects: {data.projects.length} ({data.projects.filter((p: any) => p.published).length} published, {data.projects.filter((p: any) => !p.published).length} draft). Services: {data.services.length}. Recent inquiries: {inbox.length}.</p>
      <details><summary>Inquiries</summary>{inbox.map(i => <p key={i.id} className="border-b border-[#E8E8E8] py-3"><b>{i.name}</b> <a href={`mailto:${i.email}`}>{i.email}</a><br />{i.service} {i.budget}<br />{i.message}</p>)}</details>
      {Object.keys(data).map(k => <Field key={k} name={k} value={data[k]} set={v => setData({ ...data, [k]: v })} />)}
      <div className="sticky bottom-0 bg-[#FAFAFA] py-3 flex flex-wrap gap-2 items-center">
        <button className="btn" onClick={() => save('draft')}>Save draft</button><a className="btn" href="/?preview" target="_blank">Preview draft</a>
        <button className="btn solid" onClick={() => save('published')}>Publish</button><span role="status">{msg}</span></div>
    </> : <p>{msg || 'Loading…'}</p>}</main>
}
