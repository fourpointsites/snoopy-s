import { useEffect, useRef } from 'react'

// Visible by default; only fades in once JS has confirmed it is below the fold.
export default function Reveal({ children, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < innerHeight) return
    el.classList.add('rv')
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('rv--in'); io.disconnect() } }, { threshold: 0.12 })
    io.observe(el)
    const t = setTimeout(() => el.classList.add('rv--in'), 6000) // safety net: never leave content hidden
    return () => { io.disconnect(); clearTimeout(t) }
  }, [])
  return <Tag ref={ref} className={className}>{children}</Tag>
}
