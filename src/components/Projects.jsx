import { projects } from '../data/content.js'
import { ArrowUpRight } from './Icons.jsx'
import ProjectMock from './ProjectMock.jsx'

export default function Projects() {
  return (
    <section id="proyectos" className="projects">
      <div className="wrap">
        <div className="section-head rv">
          <div className="section-head__left">
            <p className="eyebrow">Proyectos</p>
            <h2 className="section-title">En producción.</h2>
          </div>
          <p className="projects__intro">
            Proyectos reales, desplegados y con usuarios. Cada uno me enseñó algo que ningún tutorial cuenta.
          </p>
        </div>

        <div className="cards-grid st">
          {projects.map((p) => (
            <article key={p.title} className="card project rv">
              <div className="project__media" style={{ background: p.gradient }}>
                {p.images ? (
                  <div className="slides">
                    {p.images.map((src, i) => (
                      <img key={src} className={`slides__img`} src={src} alt={`${p.title}: pantalla ${i + 1}`} style={{ animationDelay: `${i * 4}s` }} loading="lazy" />
                    ))}
                  </div>
                ) : p.image ? (
                  <img className="shot" src={p.image} alt={`Captura de ${p.title}`} loading="lazy" />
                ) : (
                  <ProjectMock type={p.mock} />
                )}
              </div>
              <div className="project__body">
                <div className="project__status"><span className="dot" />En producción</div>
                <h3 className="project__title">{p.title}</h3>
                <p className="project__desc">{p.description}</p>
                <div className="tags mono">
                  {p.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
                <div className="project__links">
                  {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer">Ver en vivo <ArrowUpRight /></a>}
                  {p.code && <a href={p.code} target="_blank" rel="noopener noreferrer" className={p.demo ? 'secondary' : undefined}>Código {!p.demo && <ArrowUpRight />}</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
