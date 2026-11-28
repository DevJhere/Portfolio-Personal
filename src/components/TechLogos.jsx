// Logos simplificados. Puedes sustituirlos por los SVG oficiales
// (p. ej. desde https://simpleicons.org o https://devicon.dev).

const Node = () => (
  <svg className="tech__logo" viewBox="0 0 32 32" role="img" aria-label="Logo de Node.js">
    <path d="M16 2.5 28 9.4v13.2L16 29.5 4 22.6V9.4z" fill="#3c873a" />
    <path d="M16 2.5 28 9.4v13.2L16 29.5z" fill="#5fa04e" />
    <text x="16" y="20" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9" fontWeight="700" fill="#fff">node</text>
  </svg>
)
const JS = () => (
  <svg className="tech__logo" viewBox="0 0 32 32" role="img" aria-label="Logo de JavaScript">
    <rect width="32" height="32" rx="4" fill="#f7df1e" />
    <text x="27" y="27" textAnchor="end" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="800" fill="#111">JS</text>
  </svg>
)
const Shield = ({ label, num, dark, light }) => (
  <svg className="tech__logo" viewBox="0 0 32 32" role="img" aria-label={label}>
    <path d="M4 2h24l-2.2 25L16 30l-9.8-3z" fill={dark} />
    <path d="M16 4v23.6l7.9-2.3L25.8 4z" fill={light} />
    <text x="16" y="22" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="800" fill="#fff">{num}</text>
  </svg>
)
const ReactLogo = () => (
  <svg className="tech__logo" viewBox="-12 -12 24 24" role="img" aria-label="Logo de React">
    <circle r="2.1" fill="#61dafb" />
    <g fill="none" stroke="#61dafb" strokeWidth="1.1">
      <ellipse rx="10" ry="3.9" />
      <ellipse rx="10" ry="3.9" transform="rotate(60)" />
      <ellipse rx="10" ry="3.9" transform="rotate(120)" />
    </g>
  </svg>
)
const Claude = () => (
  <svg className="tech__logo" viewBox="-16 -16 32 32" role="img" aria-label="Logo de Claude">
    <g stroke="#d97757" strokeWidth="3" strokeLinecap="round">
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <path key={deg} d="M0 -3V-13" transform={`rotate(${deg})`} />
      ))}
    </g>
  </svg>
)

const PHP = () => (
  <svg className="tech__logo" viewBox="0 0 32 32" role="img" aria-label="Logo de PHP">
    <ellipse cx="16" cy="16" rx="15" ry="9" fill="#777bb4" />
    <text x="16" y="19.5" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="800" fill="#fff">php</text>
  </svg>
)

const Java = () => (
  <svg className="tech__logo" viewBox="0 0 128 128" role="img" aria-label="Logo de Java">
    <path fill="#0074BD" d="M47.617 98.12s-4.767 2.774 3.397 3.71c9.892 1.13 14.947.968 25.845-1.092 0 0 2.871 1.795 6.873 3.351-24.439 10.47-55.308-.607-36.115-5.969zm-2.988-13.665s-5.348 3.959 2.823 4.805c10.567 1.091 18.91 1.18 33.354-1.6 0 0 1.993 2.025 5.132 3.131-29.542 8.64-62.446.68-41.309-6.336z" />
    <path fill="#EA2D2E" d="M69.802 61.271c6.025 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.792 15.635-29.58 0 .001-42.731 10.67-22.324 34.187z" />
    <path fill="#0074BD" d="M102.123 108.229s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.094.171-4.451-1.938 3.899-4.625 6.526-5.192 2.739-.593 4.303-.485 4.303-.485-4.953-3.487-32.013 6.85-13.743 9.815 49.821 8.076 90.817-3.637 77.896-9.468zM49.912 70.294s-22.686 5.389-8.033 7.348c6.188.828 18.518.638 30.011-.326 9.39-.789 18.813-2.474 18.813-2.474s-3.308 1.419-5.704 3.053c-23.042 6.061-67.544 3.238-54.731-2.958 10.832-5.239 19.644-4.643 19.644-4.643zm40.697 22.747c23.421-12.167 12.591-23.86 5.032-22.285-1.848.385-2.677.72-2.677.72s.688-1.079 2-1.543c14.953-5.255 26.451 15.503-4.823 23.725 0-.002.359-.327.468-.617z" />
    <path fill="#EA2D2E" d="M76.491 1.587S89.459 14.563 64.188 34.51c-20.266 16.006-4.621 25.13-.007 35.559-11.831-10.673-20.509-20.07-14.688-28.815C58.041 28.42 81.722 22.195 76.491 1.587z" />
    <path fill="#0074BD" d="M52.214 126.021c22.476 1.437 57-.8 57.817-11.436 0 0-1.571 4.032-18.577 7.231-19.186 3.612-42.854 3.191-56.887.874 0 .001 2.875 2.381 17.647 3.331z" />
  </svg>
)

const Agent = () => (
  <svg className="tech__logo" viewBox="0 0 32 32" role="img" aria-label="Icono de agente">
    <path d="M16 3v4" stroke="#8b8cff" strokeWidth="2" strokeLinecap="round" />
    <circle cx="16" cy="3" r="1.8" fill="#8b8cff" />
    <rect x="5" y="8" width="22" height="17" rx="5" fill="#2a2850" stroke="#8b8cff" strokeWidth="1.6" />
    <circle cx="12" cy="16" r="2.4" fill="#34d399" />
    <circle cx="20" cy="16" r="2.4" fill="#34d399" />
    <path d="M12 21h8" stroke="#8b8cff" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)
const Skills = () => (
  <svg className="tech__logo" viewBox="0 0 32 32" role="img" aria-label="Icono de Skills">
    <path d="M18 2 6 18h8l-2 12 14-18h-8z" fill="#fbbf24" />
  </svg>
)
const MCP = () => (
  <svg className="tech__logo" viewBox="0 0 32 32" role="img" aria-label="Icono de MCP">
    <g stroke="#8b8cff" strokeWidth="2" strokeLinecap="round">
      <path d="M16 16 6 8M16 16l10-8M16 16 6 24M16 16l10 8" />
    </g>
    <circle cx="16" cy="16" r="5" fill="#d97757" />
    {[[6, 8], [26, 8], [6, 24], [26, 24]].map(([x, y]) => (
      <circle key={x + '' + y} cx={x} cy={y} r="3" fill="#2a2850" stroke="#8b8cff" strokeWidth="1.6" />
    ))}
  </svg>
)

export const techLogos = {
  agent: Agent,
  skills: Skills,
  mcp: MCP,
  php: PHP,
  java: Java,
  node: Node,
  js: JS,
  html: () => <Shield label="Logo de HTML5" num="5" dark="#e34f26" light="#ef652a" />,
  css: () => <Shield label="Logo de CSS3" num="3" dark="#1572b6" light="#33a9dc" />,
  react: ReactLogo,
  claude: Claude,
}
