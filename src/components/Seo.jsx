import { useEffect } from 'react'

function setMeta(selector, attr, key, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

// Keeps title/description/Open Graph in sync on client-side navigation.
// Crawlers get the same values pre-rendered into each route's HTML by scripts/postbuild.mjs.
export default function Seo({ title, description, noindex = false }) {
  useEffect(() => {
    document.title = title
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex' : 'index, follow')
  }, [title, description, noindex])
  return null
}
