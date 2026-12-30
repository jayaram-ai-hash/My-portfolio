import { upload } from '../lib'
const blank: Record<string, any> = {
  services: { title: 'New service', text: '', features: [], price: '', time: '', active: false },
  projects: { title: 'New project', category: 'Web', text: '', tech: '', role: '', date: '', image: '', live: '', code: '', featured: false, published: false },
  testimonials: { name: '', company: '', review: '' }, stats: { label: '', value: 0 }, socials: { label: '', url: '' }, process: ['', ''],
}
export default function Field({ name, value, set }: { name: string; value: any; set: (v: any) => void }) {
  if (typeof value === 'boolean') return <label className="flex gap-2"><input type="checkbox" className="!w-auto" checked={value} onChange={e => set(e.target.checked)} />{name}</label>
  if (Array.isArray(value)) {
    const move = (i: number, d: number) => { const a = [...value]; const j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; set(a) }
    return <fieldset className="border border-[#E8E8E8] p-3 space-y-3"><legend>{name}</legend>
      {value.map((v, i) => <div key={i} className="space-y-2 border-b border-[#E8E8E8] pb-3">
        <Field name={String(v?.title ?? v?.name ?? `Item ${i + 1}`)} value={v} set={n => set(value.map((x, j) => j === i ? n : x))} />
        <div className="flex gap-4 text-sm"><button onClick={() => move(i, -1)}>Move up</button><button onClick={() => move(i, 1)}>Move down</button>
          <button className="text-red-700" onClick={() => confirm('Delete this item?') && set(value.filter((_, j) => j !== i))}>Delete</button></div></div>)}
      <button className="btn" onClick={() => set([...value, structuredClone(blank[name] ?? '')])}>Add to {name}</button></fieldset>
  }
  if (value && typeof value === 'object') return <details className="space-y-3"><summary>{name}</summary>{Object.entries(value).map(([k, v]) => <Field key={k} name={k} value={v} set={n => set({ ...value, [k]: n })} />)}</details>
  if (typeof value === 'number') return <label className="block">{name}<input type="number" value={value} onChange={e => set(Number(e.target.value))} /></label>
  const file = ['photo', 'image', 'cvUrl'].includes(name)
  return <label className="block">{name}
    {name === 'accent' ? <input type="color" value={value} onChange={e => set(e.target.value)} /> : <textarea rows={value.length > 60 ? 3 : 1} value={value} onChange={e => set(e.target.value)} />}
    {file && <input type="file" accept={name === 'cvUrl' ? '.pdf' : 'image/*'} onChange={async e => { const f = e.target.files?.[0]; if (f) try { set(await upload(f)) } catch { alert('Upload failed. Check the file size and your admin access.') } }} />}</label>
}
