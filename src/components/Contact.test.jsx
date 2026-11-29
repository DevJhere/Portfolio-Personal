import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest'

// FORMSPREE_ID se lee al cargar el módulo: hay que reimportar tras cambiar el entorno.
async function loadContact(id) {
  vi.resetModules()
  vi.stubEnv('VITE_FORMSPREE_ID', id)
  return (await import('./Contact.jsx')).default
}

function fill(over = {}) {
  const v = { nombre: 'Laura', apellidos: 'García López', email: 'laura@empresa.com', mensaje: 'Hola', ...over }
  for (const [name, value] of Object.entries(v)) {
    fireEvent.change(document.querySelector(`[name="${name}"]`), { target: { value } })
  }
}
const submit = () => fireEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks() })

describe('Contact: validación', () => {
  beforeEach(() => { vi.stubGlobal('fetch', vi.fn()) })

  test.each([
    ['nombre con números', { nombre: 'L4ura' }, /tu nombre/i],
    ['apellidos vacíos', { apellidos: '' }, /tus apellidos/i],
    ['email sin dominio', { email: 'laura@' }, /correo válido/i],
    ['email con puntos dobles', { email: 'a..b@empresa.com' }, /correo válido/i],
    ['mensaje de más de 2000 caracteres', { mensaje: 'x'.repeat(2001) }, /2000/],
  ])('%s bloquea el envío y muestra el error', async (_n, over, msg) => {
    const Contact = await loadContact('abc')
    render(<Contact />)
    fill(over)
    submit()
    expect(await screen.findByRole('alert')).toHaveTextContent(msg)
    expect(fetch).not.toHaveBeenCalled()
  })
})

describe('Contact: envío con Formspree', () => {
  test('hace POST JSON al endpoint y muestra éxito', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    const Contact = await loadContact('abc123')
    render(<Contact />)
    fill()
    submit()
    expect(await screen.findByText('¡Mensaje enviado!')).toBeInTheDocument()
    const [url, opts] = fetchMock.mock.calls[0]
    expect(url).toBe('https://formspree.io/f/abc123')
    expect(opts.method).toBe('POST')
    expect(JSON.parse(opts.body)).toMatchObject({ nombre: 'Laura', email: 'laura@empresa.com' })
  })

  test('si Formspree responde error, muestra el aviso y no el éxito', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    const Contact = await loadContact('abc123')
    render(<Contact />)
    fill()
    submit()
    expect(await screen.findByText(/no se pudo enviar/i)).toBeInTheDocument()
    expect(screen.queryByText('¡Mensaje enviado!')).not.toBeInTheDocument()
  })

  test('si fetch rechaza (red caída), muestra el aviso', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('net')))
    const Contact = await loadContact('abc123')
    render(<Contact />)
    fill()
    submit()
    expect(await screen.findByText(/no se pudo enviar/i)).toBeInTheDocument()
  })

  test('honeypot relleno finge éxito sin llamar a fetch', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const Contact = await loadContact('abc123')
    render(<Contact />)
    fill()
    fireEvent.change(document.querySelector('[name="_gotcha"]'), { target: { value: 'bot' } })
    submit()
    expect(await screen.findByText('¡Mensaje enviado!')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  test('segundo envío dentro de 30 s no llama a fetch', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    const Contact = await loadContact('abc123')
    render(<Contact />)
    fill(); submit()
    fireEvent.click(await screen.findByRole('button', { name: /enviar otro/i }))
    fill(); submit()
    expect(await screen.findByText(/no se pudo enviar/i)).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})

describe('Contact: sin VITE_FORMSPREE_ID', () => {
  test('simula el envío: muestra éxito y no llama a fetch', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    vi.spyOn(console, 'info').mockImplementation(() => {})
    const Contact = await loadContact('')
    render(<Contact />)
    fill(); submit()
    await waitFor(() => expect(screen.getByText('¡Mensaje enviado!')).toBeInTheDocument(), { timeout: 3000 })
    expect(fetchMock).not.toHaveBeenCalled()
    expect(console.info).toHaveBeenCalled()
  })
})
