import { useEffect } from 'react'

// Si el navegador no soporta animaciones ligadas al scroll (p. ej. Firefox),
// usamos IntersectionObserver para mostrar/ocultar los elementos .rv
// tanto al bajar como al subir.
export default function useScrollReveal() {
  useEffect(() => {
    if (typeof CSS !== 'undefined' && CSS.supports('animation-timeline: view()')) return
    if (!('IntersectionObserver' in window)) return

    document.documentElement.classList.add('js-reveal')
    const els = document.querySelectorAll('.rv')
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-visible', e.isIntersecting)),
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    els.forEach((el) => io.observe(el))

    // Barra de progreso de lectura
    const bar = document.querySelector('.progress')
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      document.documentElement.classList.remove('js-reveal')
    }
  }, [])
}
