import { useState } from 'react'
import Seo from '../components/Seo.jsx'
import { PAGES } from '../data/seo.js'
import { BIZ } from '../data/business.js'

// Submission mode comes from build-time env vars (see README):
//  VITE_FORM_ENDPOINT -> POSTs JSON to a form service (e.g. Formspree) and reports the real result
//  VITE_CONTACT_EMAIL -> opens the visitor's email app with the request filled in
//  neither            -> prepares the request to copy. It never claims anything was sent.
const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL || BIZ.email
const MODE = ENDPOINT ? 'endpoint' : EMAIL ? 'email' : 'copy'
const LABEL = { endpoint: 'Send request', email: 'Open email to send', copy: 'Copy my request' }

const compose = (v) =>
  [`Name: ${v.name}`, `Email: ${v.email}`, v.phone ? `Phone: ${v.phone}` : null, `Vehicle: ${v.vehicle}`, `What I need: ${v.need}`, '', v.message].filter((l) => l !== null).join('\n')

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const callMsg = BIZ.tel ? `Please call ${BIZ.phone}.` : 'Please try again in a moment.'

  async function onSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const d = Object.fromEntries(new FormData(form))
    if (d.company) return
    const v = { name: d.name.trim(), email: d.email.trim(), phone: d.phone?.trim(), vehicle: d.vehicle.trim(), need: d.need.trim(), message: d.message?.trim() || '' }

    if (MODE === 'endpoint') {
      setStatus('sending'); setError('')
      try {
        const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
        if (!res.ok) throw new Error(String(res.status))
        setStatus('sent'); form.reset()
      } catch {
        setStatus('error'); setError(`We couldn’t send that. ${callMsg}`)
      }
      return
    }
    if (MODE === 'email') {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Detailing quote request')}&body=${encodeURIComponent(compose(v))}`
      setStatus('opened'); return
    }
    try {
      await navigator.clipboard.writeText(compose(v)); setStatus('copied')
    } catch {
      setStatus('error'); setError('Your browser blocked copying.')
    }
  }

  return (
    <>
      <Seo {...PAGES['/contact']} />
      <section className="pagehead">
        <div className="wrap">
          <h1>Request a <em>quote.</em></h1>
          <p className="lede">Tell us about your vehicle. Rather talk? Call <a href={`tel:${BIZ.tel}`}>{BIZ.phone}</a>.</p>
        </div>
      </section>

      <section className="contactbody">
        <div className="wrap formwrap">
          <div>
            {status === 'sent' ? (
              <div role="status"><h2>Request sent.</h2><p>Thank you. {BIZ.name} will get back to you.</p></div>
            ) : (
              <form onSubmit={onSubmit}>
                <div className="field"><label htmlFor="name">Name</label><input id="name" name="name" autoComplete="name" required /></div>
                <div className="row">
                  <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
                  <div className="field"><label htmlFor="phone">Phone <span>(optional)</span></label><input id="phone" name="phone" type="tel" autoComplete="tel" /></div>
                </div>
                <div className="field"><label htmlFor="vehicle">Vehicle <span>(year, make, model)</span></label><input id="vehicle" name="vehicle" placeholder="e.g. 2019 Toyota Camry" required /></div>
                <div className="field"><label htmlFor="need">What are you looking for?</label><input id="need" name="need" placeholder="Interior, exterior, full detail, something specific…" required /></div>
                <div className="field"><label htmlFor="message">Anything else? <span>(optional)</span></label>
                  <textarea id="message" name="message" rows="5" placeholder="Condition, pets, stains, preferred days…" /></div>
                <div className="field field--hp" aria-hidden="true"><label htmlFor="company">Company</label><input id="company" name="company" tabIndex={-1} autoComplete="off" /></div>
                <button className="btn btn--primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : LABEL[MODE]}</button>
                <div className="status" role="status" aria-live="polite">
                  {status === 'copied' && <p>Your request is copied. <strong>Nothing has been sent yet.</strong>{BIZ.tel ? <> Call <a href={`tel:${BIZ.tel}`}>{BIZ.phone}</a> or paste it into a message.</> : ' Paste it into a message to the business.'}</p>}
                  {status === 'opened' && <p>Your email app should have opened. The request is sent once you send it from there.</p>}
                  {status === 'error' && <p className="err">{error}</p>}
                </div>
              </form>
            )}
          </div>


        </div>
      </section>
    </>
  )
}
