import { Link, NavLink } from 'react-router-dom'
import { BIZ, NAV } from '../data/business.js'

export default function Header() {
  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <Link to="/" className="logo" aria-label={BIZ.name}>
          <span>Snoopy’s</span>
          <small>Professional Auto Detailing</small>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => <NavLink key={n.to} to={n.to} end>{n.label}</NavLink>)}
          <a className="nav__tel" href={`tel:${BIZ.tel}`}>{BIZ.phone}</a>
        </nav>
      </div>
    </header>
  )
}
