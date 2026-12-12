import { Link } from 'react-router-dom'
import { ArrowUpRight, Plus } from 'lucide-react'
import Seo from '../components/Seo.jsx'
import Reveal from '../components/Reveal.jsx'
import { photoFor } from '../components/Photo.jsx'
import { PAGES } from '../data/seo.js'
import { BIZ, SERVICES, FACTS, ALSO_SERVING, PRICES } from '../data/business.js'

const STEPS = [
  { t: 'Tell us about your vehicle', d: 'Call, or send the short form: what you drive, and what you’d like done.' },
  { t: 'Receive your quote', d: 'Every vehicle is different, so pricing is confirmed with you directly after hearing what you need.' },
  { t: 'Leave it with us', d: 'Agree on the plan and a time that suits you.' },
]

const SPEC = [
  ['Vehicle', 'Year, make and model'],
  ['The goal', 'Interior, exterior, or the complete detail'],
  ['Condition', 'Current state, and anything you’d like addressed'],
  ['Notes', 'Pets, smoke, spills or stains'],
  ['Timing', 'Days and times that work for you'],
]

const FAQ = [
  { q: 'How much does detailing cost?', a: 'It depends on the vehicle and what you need. Call or send a request and you’ll receive a quote.' },
  { q: 'What should I tell you?', a: 'Year, make and model, what you want done, the vehicle’s condition, and days that work for you.' },
  { q: 'Can you come to me?', a: 'Ask when you call or request a quote. Availability for your address is confirmed with you directly.' },
  { q: 'Where are you based?', a: `${BIZ.name} is based in ${BIZ.city}, ${BIZ.region}.` },
]

export default function Home() {
  const photos = ['hero', 'gallery-1', 'gallery-2', 'gallery-3', 'gallery-4', 'gallery-5', 'gallery-6'].map((s) => photoFor(s))
  const heroImg = photos[0]
  const gallery = photos.slice(1).filter(Boolean)
  return (
    <>
      <Seo {...PAGES['/']} />

      <section className="hero">
        <div className="wrap hero__in">
          <div className="hero__copy">
            <p className="eyebrow"><i /> {BIZ.city}, California</p>
            <h1>The finish your vehicle <em>deserves.</em></h1>
            <p className="hero__sub">{BIZ.name}. Call for a quote, or tell us about your vehicle online.</p>
            <div className="actions">
              <a className="btn btn--gold" href={`tel:${BIZ.tel}`}>{BIZ.phone}</a>
              <Link className="btn btn--line" to="/contact">Request a quote <ArrowUpRight size={18} /></Link>
            </div>
          </div>
          <div className="hero__art" aria-hidden={!heroImg}>
            {heroImg ? <img src={heroImg} alt={`${BIZ.name}`} /> : <div className="paint"><span /></div>}
          </div>
        </div>
        <div className="wrap hero__meta">
          <span>{BIZ.city}, {BIZ.region}</span>
          <span>Professional auto detailing</span>
          <a href={`tel:${BIZ.tel}`}>{BIZ.phone}</a>
        </div>
      </section>

      <Reveal as="section" className="statement">
        <div className="wrap">
          <p>Every vehicle is different, so every quote begins with a <em>conversation.</em></p>
        </div>
      </Reveal>

      {SERVICES.length > 0 && (
        <Reveal as="section" className="block" id="services">
          <div className="wrap">
            <p className="kicker">Services</p>
            <ul className="list">
              {SERVICES.map((s, i) => (
                <li key={s.title}><span className="num">{String(i + 1).padStart(2, '0')}</span><h3>{s.title}</h3><p>{s.text}</p></li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}

      {FACTS.length > 0 && (
        <Reveal as="section" className="block block--tight"><div className="wrap"><ul className="chips">{FACTS.map((f) => <li key={f}>{f}</li>)}</ul></div></Reveal>
      )}

      {PRICES.length > 0 && (
        <Reveal as="section" className="block"><div className="wrap">
          <p className="kicker">Pricing</p>
          <ul className="prices">{PRICES.map((p) => <li key={p.label}><span>{p.label}</span><strong>{p.price}</strong></li>)}</ul>
        </div></Reveal>
      )}

      <Reveal as="section" className="block" id="how">
        <div className="wrap">
          <p className="kicker">The process</p>
          <ol className="list">
            {STEPS.map((s, i) => (
              <li key={s.t}><span className="num">{String(i + 1).padStart(2, '0')}</span><h3>{s.t}</h3><p>{s.d}</p></li>
            ))}
          </ol>
        </div>
      </Reveal>

      {gallery.length > 0 && (
        <Reveal as="section" className="block" id="work">
          <div className="wrap">
            <p className="kicker">Recent work</p>
            <div className="mosaic">{gallery.map((src, i) => <img key={i} src={src} alt={`${BIZ.name}, work ${i + 1}`} loading="lazy" />)}</div>
          </div>
        </Reveal>
      )}

      <Reveal as="section" className="block block--panel" id="spec">
        <div className="wrap two">
          <div>
            <p className="kicker">Your request</p>
            <h2>What to <em>tell us.</em></h2>
            <p className="muted">The more we know about your vehicle, the more accurate the quote.</p>
            <Link className="btn btn--gold" to="/contact">Request a quote</Link>
          </div>
          <dl className="spec">
            {SPEC.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </Reveal>

      <Reveal as="section" className="block" id="area">
        <div className="wrap two">
          <div>
            <p className="kicker">Location</p>
            <h2>Based in <em>{BIZ.city}.</em></h2>
            <p className="muted">{BIZ.name} is based in {BIZ.city}, California.{ALSO_SERVING.length > 0 && <> Also serving {ALSO_SERVING.join(', ')}.</>} Not sure about your address? Just ask.</p>
          </div>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}><summary>{f.q}<Plus size={18} /></summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </Reveal>

      <section className="cta">
        <div className="wrap">
          <p className="kicker">Get in touch</p>
          <h2>Let’s talk about <em>your vehicle.</em></h2>
          <a className="cta__tel" href={`tel:${BIZ.tel}`}>{BIZ.phone}</a>
          <div className="actions"><Link className="btn btn--line" to="/contact">Or request a quote online <ArrowUpRight size={18} /></Link></div>
        </div>
      </section>
    </>
  )
}
