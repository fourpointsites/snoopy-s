import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <section className="section wrap">
      <Seo title="Page not found | Snoopy’s Professional Auto Detailing" description="That page doesn’t exist." noindex />
      <h1>That page isn’t here.</h1>
      <p><Link className="btn" to="/">Back to home</Link></p>
    </section>
  )
}
