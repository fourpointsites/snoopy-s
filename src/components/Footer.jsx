import { Link } from 'react-router-dom'
import { BIZ, HOURS } from '../data/business.js'

export default function Footer() {
  const social = [['Instagram', BIZ.instagram], ['Facebook', BIZ.facebook], ['Yelp', BIZ.yelp]].filter(([, u]) => u)
  return (
    <>
      <footer className="ftr">
        <div className="wrap ftr__in">
          <div>
            <p className="ftr__name">{BIZ.name}</p>
            <p>{BIZ.city}, {BIZ.region}</p>
          </div>
          <div>
            <p><a href={`tel:${BIZ.tel}`}>{BIZ.phone}</a></p>
            {BIZ.email && <p><a href={`mailto:${BIZ.email}`}>{BIZ.email}</a></p>}
            {HOURS.map((h) => <p key={h}>{h}</p>)}
            <p><Link to="/contact">Get a quote</Link>{social.map(([n, u]) => <span key={n}> · <a href={u} target="_blank" rel="noopener noreferrer">{n}</a></span>)}</p>
          </div>
        </div>
        <div className="wrap ftr__fine">© {new Date().getFullYear()} {BIZ.name}</div>
      </footer>
      <div className="callbar">
        <a href={`tel:${BIZ.tel}`}>Call</a>
        <Link to="/contact">Get a quote</Link>
      </div>
    </>
  )
}
