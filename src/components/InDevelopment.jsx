import { inDevelopment } from '../data/content.js'
import { Wrench } from './Icons.jsx'

export default function InDevelopment() {
  return (
    <section className="dev" aria-labelledby="dev-t">
      <div className="wrap">
        <div className="dev__head rv rv-l">
          <h2 id="dev-t">En el taller</h2>
          <span className="mono">próximamente</span>
        </div>
        <div className="cards-grid st">
          {inDevelopment.map((p) => (
            <article key={p.title} className="card dev-card rv">
              <span className="badge-dev"><Wrench />En desarrollo</span>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="mono">{p.stack}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
