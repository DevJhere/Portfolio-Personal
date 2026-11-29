import { hobbies, traits } from '../data/content.js'
import { hobbyIcons } from './Icons.jsx'

export default function About() {
  return (
    <section id="sobre-mi" className="section section--line">
      <div className="wrap about__grid">
        <div className="about__text rv rv-l">
          <p className="eyebrow">Sobre mí</p>
          <h2 className="section-title">
            Detrás del código hay <span className="grad">una persona curiosa.</span>
          </h2>
          <p className="lead">
            Llegué a la programación desmontando cosas para ver cómo funcionaban, y nunca he dejado de
            hacerlo. Me gusta entender el porqué antes que el cómo, trabajar en equipo y dejar las cosas
            un poco mejor de lo que las encontré.
          </p>
          <p className="lead">
            Fuera de la pantalla soy bastante más tranquilo de lo que mi historial de commits sugiere.
          </p>
          <div className="chips">
            {traits.map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>

        <div className="hobbies st">
          {hobbies.map((h) => (
            <div key={h.title} className="card hobby rv">
              <span className="hobby__icon" style={{ background: h.bg, color: h.color }}>{hobbyIcons[h.icon]}</span>
              <strong>{h.title}</strong>
              <p>{h.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
