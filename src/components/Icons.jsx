// Self-contained inline SVG icons — no external icon library needed.

export function MailIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Email">
      <circle cx="24" cy="24" r="24" fill="#ffffff" />
      <rect x="9" y="15" width="30" height="19" rx="2" fill="#ea4335" />
      <path d="M10 17.5 24 27.5 38 17.5" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M9 33.5 19.5 25M39 33.5 28.5 25" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function GithubIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-label="GitHub">
      <circle cx="12" cy="12" r="12" fill="#181717" />
      <path
        fill="#ffffff"
        d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.34-3.8-1.34-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.23.71-1.51-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.01-.12-.29-.5-1.43.11-2.98 0 0 .94-.3 3.09 1.15a10.7 10.7 0 0 1 5.62 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.69.11 2.98.72.78 1.16 1.78 1.16 3.01 0 4.32-2.64 5.27-5.15 5.55.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8z"
      />
    </svg>
  )
}

export function LinkedinIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" role="img" aria-label="LinkedIn">
      <circle cx="12" cy="12" r="12" fill="#0a66c2" />
      <path
        fill="#ffffff"
        d="M18.1 18.9h-2.6v-4.1c0-1-.02-2.28-1.39-2.28-1.39 0-1.6 1.08-1.6 2.2v4.18H10V9.4h2.5v1.3h.04a2.74 2.74 0 0 1 2.46-1.35c2.63 0 3.12 1.73 3.12 3.98v5.57zM7.3 7.94a1.51 1.51 0 1 1 0-3.02 1.51 1.51 0 0 1 0 3.02zM8.6 18.9H6V9.4h2.6v9.5zM19.6 6.8H4.4a.9.9 0 0 0-.9.9v14a.9.9 0 0 0 .9.9h15.2a.9.9 0 0 0 .9-.9v-14a.9.9 0 0 0-.9-.9z"
      />
    </svg>
  )
}

export function InstagramIcon({ size = 32 }) {
  const gradientId = `ig-gradient-${Math.random().toString(36).slice(2, 9)}`
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Instagram">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#feda75" />
          <stop offset="30%" stopColor="#fa7e1e" />
          <stop offset="60%" stopColor="#d62976" />
          <stop offset="100%" stopColor="#4f5bd5" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="13" fill={`url(#${gradientId})`} />
      <rect x="10" y="10" width="28" height="28" rx="9" fill="none" stroke="#ffffff" strokeWidth="3" />
      <circle cx="24" cy="24" r="7" fill="none" stroke="#ffffff" strokeWidth="3" />
      <circle cx="33" cy="15" r="2.2" fill="#ffffff" />
    </svg>
  )
}

export function ArrowUpRightIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" role="img" aria-label="Open link">
      <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MenuIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" role="img" aria-label="Menu">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function CloseIcon({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" role="img" aria-label="Close menu">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
