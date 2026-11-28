// Previsualizaciones dibujadas con CSS. Cuando tengas capturas reales,
// indica la ruta en "image" dentro de data/content.js y esto dejará de usarse.

const P = 'rgba(255,255,255,.06)'

function Calendar() {
  const hi = { 1: '#6366f1', 4: '#a855f7', 9: '#6366f1', 13: '#ec4899' }
  return (
    <div className="mock mock--window shot" style={{ background: '#0f0e1f' }} aria-hidden="true">
      <div className="mock__dots">
        <span style={{ background: '#ff5f57' }} /><span style={{ background: '#febc2e' }} /><span style={{ background: '#28c840' }} />
      </div>
      <div className="mock__cal">
        {Array.from({ length: 14 }, (_, i) => <span key={i} style={hi[i] ? { background: hi[i] } : undefined} />)}
      </div>
      <div className="mock__bar" style={{ width: '60%', background: 'rgba(255,255,255,.12)' }} />
      <div className="mock__bar" style={{ width: '40%', background: 'rgba(255,255,255,.08)' }} />
    </div>
  )
}

function Phone() {
  return (
    <div className="mock mock--phone shot" style={{ background: '#120c1c', borderColor: 'rgba(255,255,255,.14)' }} aria-hidden="true">
      <div className="mock__bar" style={{ width: '50%', height: 8, background: 'rgba(255,255,255,.2)' }} />
      <div style={{ height: 44, borderRadius: 10, background: 'linear-gradient(90deg, #a855f7, #ec4899)' }} />
      {[60, 50, 66].map((w) => (
        <div key={w} className="mock__row"><span /><span style={{ width: `${w}%` }} /></div>
      ))}
    </div>
  )
}

function Chart() {
  const bars = [[40, .5], [65, .5], [50, .5], [85, 1], [70, .5], [95, 'b']]
  return (
    <div className="mock mock--window shot" style={{ background: '#07141a', padding: 16, gap: 14 }} aria-hidden="true">
      <div className="mock__kpis">
        <div style={{ background: 'rgba(45,212,191,.16)' }} />
        <div style={{ background: 'rgba(56,189,248,.16)' }} />
        <div style={{ background: P }} />
      </div>
      <div className="mock__chart">
        {bars.map(([h, o], i) => (
          <span key={i} style={{ height: `${h}%`, background: o === 'b' ? '#38bdf8' : o === 1 ? '#2dd4bf' : 'rgba(45,212,191,.5)' }} />
        ))}
      </div>
    </div>
  )
}

const mocks = { calendar: Calendar, phone: Phone, chart: Chart }

export default function ProjectMock({ type }) {
  const M = mocks[type] || Calendar
  return <M />
}
