import Logo from './Logo.jsx'
import { navLinks, profile } from '../data/content.js'
import { ArrowRight } from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p className="footer__quote rv rv-s">
          El código es el medio.<br />
          <span className="grad">La experiencia, el mensaje.</span>
        </p>
        <a className="btn btn-primary rv" href="#contacto">Trabajemos juntos <ArrowRight /></a>
        <div className="footer__bottom">
          <span className="logo" style={{ fontSize: 17 }}>
            <Logo height={26} />
          </span>
          <nav className="footer__nav" aria-label="Pie de página">
            {navLinks.map((l) => <a key={l.href} className="navlink" href={l.href}>{l.label}</a>)}
          </nav>
          <span className="footer__copy">© {new Date().getFullYear()} {profile.name} · Hecho con React y café</span>
        </div>
      </div>
    </footer>
  )
}
