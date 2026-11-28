import { profile, projects, inDevelopment } from '../data/content.js'
import { ArrowRight } from './Icons.jsx'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="eyebrow rise d1">{profile.role}</p>
          <h1 className="hero__title rise d2">
            Convierto ideas en webs que <span className="grad">funcionan.</span>
          </h1>
          <p className="hero__desc rise d3">
            Hola, soy <strong>{profile.name}</strong>. Construyo aplicaciones de principio a fin con
            JavaScript: interfaces en React que se sienten rápidas y APIs en Node.js que no se caen, desarrolladas junto a Claude Code.
            Tres proyectos ya en producción, y con muchas ganas del siguiente.
          </p>
          <div className="hero__actions rise d4">
            <a className="btn btn-primary" href="#proyectos">Ver proyectos <ArrowRight /></a>
            <a className="link-underline" href="#contacto">Hablemos</a>
          </div>
          <div className="hero__meta mono rise d5">
            <span>{projects.length} proyectos en producción</span>
            <span className="sep" aria-hidden="true">/</span>
            <span>{inDevelopment.length} en desarrollo</span>
            <span className="sep" aria-hidden="true">/</span>
            <span>stack JavaScript + IA</span>
          </div>
        </div>

        <div className="hero__col rise d3">
          <div className="photo">
            <div className="photo__ring" aria-hidden="true" />
            <div className="photo__mask" />
            <div className="photo__img">
              {profile.photo ? (
                <img src={profile.photo} alt={`Foto de ${profile.name}`} />
              ) : (
                <>
                  <svg width="70%" viewBox="0 0 200 180" aria-hidden="true">
                    <circle cx="100" cy="62" r="38" fill="#2a2850" />
                    <path d="M24 180c4-48 38-74 76-74s72 26 76 74z" fill="#2a2850" />
                  </svg>
                  <span className="photo__placeholder mono">[ TU FOTO AQUÍ ]</span>
                </>
              )}
            </div>
            <div className="photo__badge mono">
              <span style={{ color: 'var(--ok)' }}>~$</span>
              <span>npm run build ✓</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
