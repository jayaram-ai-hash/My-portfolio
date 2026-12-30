import { createClient } from '@supabase/supabase-js'
import * as c from './content'
const url = import.meta.env.VITE_SUPABASE_URL, key = import.meta.env.VITE_SUPABASE_ANON_KEY
export const db = url && key ? createClient(url, key) : null
const live: Record<string, any> = { site: c.site, stats: c.stats, services: c.services, projects: c.projects, skills: c.skills, testimonials: c.testimonials, process: c.process }
export const defaults = JSON.parse(JSON.stringify(live))
export async function load(id: 'published' | 'draft') {
  if (!db) return
  const { data } = await db.from('content').select('data').eq('id', id).maybeSingle()
  for (const [k, v] of Object.entries(data?.data ?? {})) {
    if (!live[k]) continue
    if (Array.isArray(live[k])) live[k].splice(0, live[k].length, ...(v as any[])); else Object.assign(live[k], v)
  }
}
export async function upload(file: File) {
  const path = `${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`
  const { error } = await db!.storage.from('media').upload(path, file)
  if (error) throw error
  return db!.storage.from('media').getPublicUrl(path).data.publicUrl
}
