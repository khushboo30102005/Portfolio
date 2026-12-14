// Shared data for the SFECAPP case-study page.
export const BASE = import.meta.env.BASE_URL
export const img = (name) => `${BASE}sfecapp/${name}.webp`
export const VIDEO = `${BASE}sfecapp/walkthrough.mp4`
export const POSTER = `${BASE}sfecapp/poster.jpg`
export const LIVE_URL = 'https://backend-with-node-js-five.vercel.app/'
/* ---------- Video chapters (seconds) – must match the rendered video ---------- */
export const chapters = [
  { t: 0, label: 'Intro' },
  { t: 3.2, label: 'Landing & sign-in' },
  { t: 22.24, label: 'Sign up' },
  { t: 26.04, label: 'My Drive' },
  { t: 29.64, label: 'Themes' },
  { t: 33.04, label: 'Sharing' },
  { t: 36.64, label: 'Workspaces' },
  { t: 40.64, label: 'Trash' },
  { t: 44.24, label: 'AI insights' },
  { t: 48.44, label: 'Settings' },
  { t: 51.84, label: 'Security' },
  { t: 55.44, label: 'Plans' },
  { t: 59.24, label: 'Stack' },
]
