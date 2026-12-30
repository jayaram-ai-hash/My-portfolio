import { useEffect, useState, AnchorHTMLAttributes, MouseEvent } from 'react'
export function go(to: string) { history.pushState(null, '', to); dispatchEvent(new PopStateEvent('popstate')); scrollTo({ top: 0, behavior: 'instant' }) }
export function usePath() {
  const read = () => location.pathname.replace(/\/$/, '') || '/'
  const [path, set] = useState(read)
  useEffect(() => { const on = () => set(read()); addEventListener('popstate', on); return () => removeEventListener('popstate', on) }, [])
  return path
}
export function Link({ to, onClick, ...p }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }) {
  return <a {...p} href={to} onClick={(e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault(); go(to); onClick?.(e) }} />
}
