import { useRef, useState } from 'react'
import { profile } from '../data/content.js'
import { Check, LinkedIn, Mail, Send, WhatsApp } from './Icons.jsx'

// Envío real del formulario con Formspree (gratis): crea un formulario en
// https://formspree.io con tu correo y pon su ID en el archivo .env:
//   VITE_FORMSPREE_ID=xxxxxxx
// Sin ID, el formulario solo simula el envío (útil en desarrollo).
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID

// Limpia el texto: quita caracteres de control y etiquetas HTML, y recorta espacios.
const clean = (v) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/<[^>]*>/g, '').trim()

const NAME_RE = /^[\p{L}][\p{L}\s'.-]{1,59}$/u
// Correo: parte local sin espacios ni símbolos peligrosos, dominio con punto y extensión de 2+ letras.
const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/

function validate(v) {
  const e = {}
  if (!NAME_RE.test(v.nombre)) e.nombre = 'Escribe tu nombre (2-60 letras, sin números ni símbolos).'
  if (!NAME_RE.test(v.apellidos)) e.apellidos = 'Escribe tus apellidos (2-60 letras, sin números ni símbolos).'
  if (v.email.length > 254 || v.email.includes('..') || !EMAIL_RE.test(v.email)) e.email = 'Introduce un correo válido, por ejemplo laura@empresa.com.'
  if (v.mensaje.length > 2000) e.mensaje = 'El mensaje no puede superar los 2000 caracteres.'
  return e
}

const COOLDOWN_MS = 30_000

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errors, setErrors] = useState({})
  const lastSent = useRef(0)

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const raw = new FormData(form)

    // Honeypot: un bot rellena este campo oculto; fingimos éxito sin enviar nada.
    if (raw.get('_gotcha')) { form.reset(); setStatus('sent'); return }

    const values = {
      nombre: clean(raw.get('nombre')),
      apellidos: clean(raw.get('apellidos')),
      email: clean(raw.get('email')),
      mensaje: clean(raw.get('mensaje')),
    }
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      form.querySelector('[aria-invalid="true"], .inp:invalid')?.focus?.()
      return
    }
    if (Date.now() - lastSent.current < COOLDOWN_MS) { setStatus('error'); return }

    setStatus('sending')
    try {
      if (FORMSPREE_ID) {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: 'POST',
          body: JSON.stringify({ ...values, _subject: 'Nuevo contacto desde tu portfolio' }),
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        })
        if (!res.ok) throw new Error('Error al enviar')
      } else {
        await new Promise((r) => setTimeout(r, 700))
        console.info('[Contacto] Formulario simulado. Configura VITE_FORMSPREE_ID para enviarlo de verdad.', values)
      }
      lastSent.current = Date.now()
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contacto" className="section section--line contact">
      <div className="wrap">
        <div className="contact__head rv">
          <p className="eyebrow">Contacto</p>
          <h2 className="contact__title">Empecemos una <span className="grad">conversación.</span></h2>
          <p className="lead" style={{ fontSize: 18 }}>
            ¿Tienes un proyecto, una vacante o simplemente quieres hablar de código? Déjame tus datos y te
            respondo en menos de 24 horas.
          </p>
        </div>

        <div className="contact__grid">
          <div className="card contact__form-card rv rv-l">
            {status === 'sent' ? (
              <div className="sent" role="status">
                <span className="sent__icon"><Check /></span>
                <h3>¡Mensaje enviado!</h3>
                <p>Gracias por escribir. Te contestaré en tu correo lo antes posible.</p>
                <button className="btn btn-ghost" type="button" onClick={() => setStatus('idle')}>Enviar otro</button>
              </div>
            ) : (
              <form className="form" onSubmit={handleSubmit} noValidate>
                <div className="field">
                  <label htmlFor="f-nombre">Nombre *</label>
                  <input className="inp" id="f-nombre" name="nombre" type="text" placeholder="Laura" required maxLength={60} autoComplete="given-name" aria-invalid={!!errors.nombre} aria-describedby="e-nombre" />
                  {errors.nombre && <p className="field__error" id="e-nombre" role="alert">{errors.nombre}</p>}
                </div>
                <div className="field">
                  <label htmlFor="f-apellidos">Apellidos *</label>
                  <input className="inp" id="f-apellidos" name="apellidos" type="text" placeholder="García López" required maxLength={60} autoComplete="family-name" aria-invalid={!!errors.apellidos} aria-describedby="e-apellidos" />
                  {errors.apellidos && <p className="field__error" id="e-apellidos" role="alert">{errors.apellidos}</p>}
                </div>
                <div className="field field--full">
                  <label htmlFor="f-email">Correo electrónico *</label>
                  <input className="inp" id="f-email" name="email" type="email" placeholder="laura@empresa.com" required maxLength={254} inputMode="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby="e-email" />
                  {errors.email && <p className="field__error" id="e-email" role="alert">{errors.email}</p>}
                </div>
                <div className="field field--full">
                  <label htmlFor="f-msg">Mensaje <small>(opcional)</small></label>
                  <textarea className="inp" id="f-msg" name="mensaje" placeholder="Cuéntame brevemente en qué puedo ayudarte" maxLength={2000} aria-invalid={!!errors.mensaje} aria-describedby="e-mensaje" />
                  {errors.mensaje && <p className="field__error" id="e-mensaje" role="alert">{errors.mensaje}</p>}
                </div>
                <input className="hp" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="form__footer">
                  <p className={`form__note ${status === 'error' ? 'form__error' : ''}`} aria-live="polite">
                    {status === 'error'
                      ? 'No se pudo enviar. Espera unos segundos e inténtalo de nuevo, o escríbeme por WhatsApp.'
                      : 'Tu mensaje llegará directamente a mi correo.'}
                  </p>
                  <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'} <Send />
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="socials rv rv-r">
            <p className="socials__label">O si lo prefieres</p>
            <a className="social" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <span className="social__icon" style={{ background: '#0a66c2' }}><LinkedIn /></span>
              <span className="social__text"><strong>LinkedIn</strong><span>Mi trayectoria y experiencia</span></span>
            </a>
            <a className="social" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">
              <span className="social__icon" style={{ background: '#1fa855' }}><WhatsApp /></span>
              <span className="social__text"><strong>WhatsApp</strong><span>Respuesta rápida y directa</span></span>
            </a>
            <a className="social" href={`mailto:${profile.email}`}>
              <span className="social__icon" style={{ background: 'rgba(99,102,241,.2)', color: '#c7c8ff' }}><Mail /></span>
              <span className="social__text"><strong>Correo</strong><span>{profile.email}</span></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
