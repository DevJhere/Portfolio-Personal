const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="2.2" {...base}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
)
export const ArrowUpRight = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="2.2" {...base}><path d="M7 17 17 7M8 7h9v9" /></svg>
)
export const Menu = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="2" {...base}><path d="M4 7h16M4 12h16M4 17h10" /></svg>
)
export const Close = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="2" {...base}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const Wrench = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="2" {...base}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" /></svg>
)
export const Send = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="2.2" {...base}><path d="m22 2-7 20-4-9-9-4z" /><path d="M22 2 11 13" /></svg>
)
export const Check = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="2.2" {...base}><path d="M20 6 9 17l-5-5" /></svg>
)
export const Mail = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.8" {...base}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
)
export const LinkedIn = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v6.35h-4v-5.63c0-1.34-.02-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97v5.73h-4z" /></svg>
)
export const WhatsApp = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1.8" {...base} stroke="#fff"><path d="M3.5 20.5 5 16.3A8.5 8.5 0 1 1 8 19.2z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a4.6 4.6 0 0 1-2.7-2.7l.8-1-1-2z" fill="#fff" stroke="none" /></svg>
)

export const hobbyIcons = {
  gamepad: (
    <svg width="24" height="24" viewBox="0 0 24 24" strokeWidth="1.8" {...base}><rect x="2" y="7" width="20" height="11" rx="5" /><path d="M7 11v3M5.5 12.5h3M15 12h.01M17.5 13.5h.01" /></svg>
  ),
  music: (
    <svg width="24" height="24" viewBox="0 0 24 24" strokeWidth="1.8" {...base}><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>
  ),
  cook: (
    <svg width="24" height="24" viewBox="0 0 24 24" strokeWidth="1.8" {...base}><path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.46.32-.84.73-1.04a4 4 0 0 0-2.13-7.59 5 5 0 0 0-9.19 0 4 4 0 0 0-2.13 7.59c.41.2.73.58.73 1.04V20a1 1 0 0 0 1 1z" /><path d="M6 17h12" /></svg>
  ),
  family: (
    <svg width="24" height="24" viewBox="0 0 24 24" strokeWidth="1.8" {...base}><circle cx="5.5" cy="6" r="2" /><path d="M2 20v-3a3.5 3.5 0 0 1 7 0v3" /><circle cx="18.5" cy="6" r="2" /><path d="M15 20v-3a3.5 3.5 0 0 1 7 0v3" /><circle cx="12" cy="11.500" r="1.700" /><path d="M9.800 20v-2a2.200 2.200 0 0 1 4.400 0v2" /></svg>
  ),
  mountain: (
    <svg width="24" height="24" viewBox="0 0 24 24" strokeWidth="1.8" {...base}><path d="m3 20 6-11 4 6 3-4 5 9z" /><circle cx="17" cy="6" r="2" /></svg>
  ),
  book: (
    <svg width="24" height="24" viewBox="0 0 24 24" strokeWidth="1.8" {...base}><path d="M2 6s3-2 10-2 10 2 10 2v13s-3-2-10-2-10 2-10 2z" /><path d="M12 4v13" /></svg>
  ),
}
