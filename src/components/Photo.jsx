// Photos are matched by file name from src/assets/photos (hero, about, gallery-1 ...).
// Empty slot -> renders nothing (callers decide the fallback), so no stock or fake imagery ever appears.
const files = import.meta.glob('../assets/photos/*.{jpg,jpeg,webp,png,avif}', { eager: true, import: 'default' })

export function photoFor(slot) {
  const key = Object.keys(files).find((k) => /\/([^/]+)\.[a-z]+$/i.exec(k)?.[1].toLowerCase() === slot)
  return key ? files[key] : null
}

export default function Photo({ slot, alt, className = '' }) {
  const src = photoFor(slot)
  if (!src) return null
  return <img className={className} src={src} alt={alt} loading="lazy" decoding="async" />
}
