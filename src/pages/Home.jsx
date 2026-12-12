import { Link } from 'react-router-dom'
import { Phone, MapPin, ArrowRight, ChevronDown } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import { photoFor } from '../components/Photo.jsx'
import { PAGES } from '../data/seo.js'
import { BIZ, SERVICES, FACTS, ALSO_SERVING, PRICES } from '../data/business.js'

const MENTION = [
  'Year, make and model of your vehicle',
  'What you’re looking for (interior, exterior, or the works)',
  'Its current condition, and anything specific you want fixed',
  'Pets, smoke, spills or stains we should know about',
  'Days and times that work for you',
]

const STEPS = [
  { t: 'Tell us about your vehicle', d: 'Call, or send the short form with your vehicle and what you’re after.' },
  { t: 'Get your quote', d: 'Every vehicle is different, so pricing is confirmed with you directly after hearing what you need.' },
  { t: 'Drive away happy', d: 'Once you’re happy with the plan, you’re set.' },
]

const FAQ = [
  { q: 'How much does detailing cost?', a: 'It depends on the vehicle and what you need, so call or send a request and you’ll get a quote.' },
  { q: 'What should I tell you?', a: 'Year, make and model, what you want done, the vehicle’s condition, and days that work for you.' },
  { q: 'Do you come to me?', a: 'Ask when you call or request a quote. Availability for your address is confirmed with you directly.' },
  { q: 'Where are you?', a: `${BIZ.name} is in ${BIZ.city}, ${BIZ.region}.` },
]

export default function Home() {
  const photos = ['hero', 'gallery-1', 'gallery-2', 'gallery-3', 'gallery-4', 'gallery-5', 'gallery-6'].map((s) => photoFor(s))
  const heroImg = photos[0]
  const gallery = photos.slice(1).filter(Boolean)
  return (
    <>
      <Seo {...PAGES['/']} />

      <section className={`hero ${heroImg ? 'hero--img' : ''}`} style={heroImg ? { '--hero': `url(${heroImg})` } : undefined}>
        <div className="wrap hero__in">
          <p className="tag"><MapPin size={14} /> {BIZ.city}, {BIZ.region}</p>
          <h1>Professional <span>auto detailing.</span></h1>
          <p className="hero__sub">{BIZ.name}. Your car, truck or SUV, treated like it’s ours.</p>
          <div className="actions">
            <a className="btn btn--red" href={`tel:${BIZ.tel}`}><Phone size={18} /> {BIZ.phone}</a>
            <Link className="btn btn--ghost" to="/contact">Get a quote <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      <section className="infobar">
        <div className="wrap infobar__in">
          <a href={`tel:${BIZ.tel}`}><small>Call</small><strong>{BIZ.phone}</strong></a>
          <div><small>Location</small><strong>{BIZ.city}, {BIZ.region}</strong></div>
          <Link to="/contact"><small>Quote</small><strong>Request online</strong></Link>
        </div>
      </section>

      {SERVICES.length > 0 && (
        <section className="block" id="services">
          <div className="wrap">
            <p className="kicker">Services</p>
            <h2>What we do.</h2>
            <ul className="tiles">
              {SERVICES.map((s, i) => (
                <li key={s.title}><span className="tiles__n">0{i + 1}</span><h3>{s.title}</h3>{s.text && <p>{s.text}</p>}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {FACTS.length > 0 && (
        <section className="block block--tight"><div className="wrap"><ul className="chips">{FACTS.map((f) => <li key={f}>{f}</li>)}</ul></div></section>
      )}

      {PRICES.length > 0 && (
        <section className="block block--alt"><div className="wrap">
          <p className="kicker">Pricing</p><h2>Straight prices.</h2>
          <ul className="prices">{PRICES.map((p) => <li key={p.label}><span>{p.label}</span><strong>{p.price}</strong></li>)}</ul>
        </div></section>
      )}

      <section className="block block--alt" id="how">
        <div className="wrap">
          <p className="kicker">How it works</p>
          <h2>Simple from the first call.</h2>
          <ol className="how">
            {STEPS.map((s, i) => <li key={s.t}><span>{i + 1}</span><h3>{s.t}</h3><p>{s.d}</p></li>)}
          </ol>
          <Link className="btn btn--red" to="/contact">Get a quote</Link>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="block" id="work">
          <div className="wrap">
            <p className="kicker">The work</p>
            <h2>See the shine.</h2>
            <div className="gal">{gallery.map((src, i) => <img key={i} src={src} alt={`${BIZ.name} work ${i + 1}`} loading="lazy" />)}</div>
          </div>
        </section>
      )}

      <section className="block" id="area">
        <div className="wrap two">
          <div>
            <p className="kicker">Where</p>
            <h2>Based in {BIZ.city}.</h2>
            <p>{BIZ.name} is in {BIZ.city}, California.{ALSO_SERVING.length > 0 && <> Also serving {ALSO_SERVING.join(', ')}.</>} Not sure about your address? Just ask.</p>
            <p className="small">Helpful to mention</p>
            <ul className="ticks">{MENTION.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
          <div>
            <p className="kicker">Questions</p>
            <h2>Good to know.</h2>
            <div className="faq">
              {FAQ.map((f) => <details key={f.q}><summary>{f.q}<ChevronDown size={18} /></summary><p>{f.a}</p></details>)}
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="wrap cta__in">
          <h2>Ready to make it shine?</h2>
          <div className="actions">
            <a className="btn btn--dark" href={`tel:${BIZ.tel}`}>Call {BIZ.phone}</a>
            <Link className="btn btn--outline-dark" to="/contact">Get a quote</Link>
          </div>
        </div>
      </section>
    </>
  )
}
