import { Link } from 'react-router-dom'
import { BIZ, HOURS } from '../data/business.js'

export default function Footer() {
  const social = [['Instagram', BIZ.instagram], ['Facebook', BIZ.facebook], ['Yelp', BIZ.yelp]].filter(([, u]) => u)
  return (
    <>
      <footer className="ftr">
        <div className="wrap">
          <p className="ftr__mark" aria-hidden="true">Snoopy’s</p>
          <div className="ftr__in">
            <div>
              <p className="ftr__name">{BIZ.name}</p>
              <p>{BIZ.city}, {BIZ.region}</p>
            </div>
            <div>
              <p><a href={`tel:${BIZ.tel}`}>{BIZ.phone}</a></p>
              {BIZ.email && <p><a href={`mailto:${BIZ.email}`}>{BIZ.email}</a></p>}
              {HOURS.map((h) => <p key={h}>{h}</p>)}
            </div>
            <div>
              <p><Link to="/contact">Get a quote</Link></p>
              {social.map(([n, u]) => <p key={n}><a href={u} target="_blank" rel="noopener noreferrer">{n}</a></p>)}
            </div>
          </div>
          <p className="ftr__fine">© {new Date().getFullYear()} {BIZ.name}</p>
        </div>
      </footer>
      <div className="callbar">
        <a href={`tel:${BIZ.tel}`}>Call</a>
        <Link to="/contact">Get a quote</Link>
      </div>
    </>
  )
}
