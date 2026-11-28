import { stackRows } from '../data/content.js'
import { techLogos } from './TechLogos.jsx'

// Cada fila repite sus items para cubrir el ancho del contenedor; el track tiene
// 2 grupos idénticos y se desplaza -50% en bucle continuo.
const REPEAT = 4

export default function Stack() {
  return (
    <section className="stack" aria-labelledby="stack-t">
      <div className="wrap">
        <div className="stack__head rv">
          <h2 id="stack-t" className="eyebrow">Mi stack</h2>
          <p>Las herramientas con las que construyo cada día.</p>
        </div>
        {stackRows.map((row, r) => {
          const items = Array.from({ length: REPEAT }, () => row.items).flat()
          return (
            <div key={row.label} className="stack__row rv">
              <h3 className="stack__label">{row.label}</h3>
              <div className={`marquee${r % 2 ? ' marquee--rev' : ''}`}>
                <div className="marquee__track">
                  {[0, 1].map((g) => (
                    <div key={g} className="marquee__group" aria-hidden={g === 1 || undefined}>
                      {items.map((t, i) => {
                        const Logo = techLogos[t.logo]
                        return (
                          <div key={i} className="card tech">
                            {Logo && <Logo />}
                            <div className="tech__text">
                              <strong className="tech__name">{t.name}</strong>
                              <span className="tech__desc">{t.desc}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
