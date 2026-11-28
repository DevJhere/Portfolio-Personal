import Background from './components/Background.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Stack from './components/Stack.jsx'
import Statement from './components/Statement.jsx'
import Projects from './components/Projects.jsx'
import InDevelopment from './components/InDevelopment.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useEffect } from 'react'
import useScrollReveal from './hooks/useScrollReveal.js'

export default function App() {
  useScrollReveal()

  // Spotlight: pasa la posición del cursor a la tarjeta bajo el puntero
  useEffect(() => {
    const move = (e) => {
      const el = e.target.closest?.('.card, .tech, .dev-card, .social')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', move, { passive: true })
    return () => document.removeEventListener('pointermove', move)
  }, [])

  return (
    <div className="pf">
      <div className="progress" aria-hidden="true" />
      <Background />
      <Navbar />
      <main>
        <Hero />
        <Stack />
        <Statement />
        <About />
        <Projects />
        <InDevelopment />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
