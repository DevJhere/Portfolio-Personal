import Logo from './Logo.jsx'
import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data/content.js'
import { Close, Menu } from './Icons.jsx'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')
  const close = () => setOpen(false)

  // Barra compacta al bajar y enlace resaltado según la sección visible
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    navLinks.forEach((l) => {
      const el = document.querySelector(l.href)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  // Cierra el menú móvil si se agranda la ventana
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 821px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
      <div className="wrap nav__bar">
        <a href="#home" className="logo" onClick={close}>
          <Logo />
        </a>

        <nav className="nav__links" aria-label="Principal">
          {navLinks.map((l) => (
            <a key={l.href} className="navlink" href={l.href} aria-current={active === l.href ? 'true' : undefined}>{l.label}</a>
          ))}
        </nav>

        <div className="nav__cta">
          {profile.available && (
            <span className="status"><span className="dot" />Disponible</span>
          )}
          <a className="btn btn-ghost" href={profile.cv} download target="_blank" rel="noopener" style={{ minHeight: 44 }}>CV</a>
        </div>

        <button
          className="burger"
          type="button"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      <nav id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-label="Menú móvil">
        {navLinks.map((l) => (
          <a key={l.href} className="navlink" href={l.href} onClick={close}>{l.label}</a>
        ))}
        <a className="btn btn-primary" href={profile.cv} download target="_blank" rel="noopener" onClick={close}>CV</a>
      </nav>
    </header>
  )
}
