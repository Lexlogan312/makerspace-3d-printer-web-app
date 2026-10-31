// The project's base address. Pasting the REST address instead (".../rest/v1") is an easy mistake,
// and the client adds that part itself, so strip it (and any trailing slash).
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, '') || undefined
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined

if (key?.startsWith('sb_secret_')) {
  // Never let the secret key reach a browser bundle.
  throw new Error('VITE_SUPABASE_PUBLISHABLE_KEY is a secret key. Use the publishable (sb_publishable_) key.')
}

/** The "Demo data" notices. Hidden for now; the live badge still says "Demo". */
export const SHOW_DEMO_NOTICE = false

export const env = {
  supabaseUrl: url ?? '',
  supabaseKey: key ?? '',
  siteUrl: ((import.meta.env.VITE_SITE_URL as string | undefined) ?? window.location.origin).replace(/\/$/, ''),
  configured: Boolean(url && key),
  /** Where students' "Request to reserve" emails go. The button is hidden when it's not set. */
  reservationEmail: (import.meta.env.VITE_RESERVATION_EMAIL as string | undefined)?.trim() || '',
}

const DEMO_KEY = 'demo'

/**
 * Demo mode shows synthetic data, for presentations, staff training and development without
 * keys. Turned on with ?demo (it then sticks for the browser tab), off with ?live. Always on
 * when no Supabase keys are configured. Every screen says when it's showing demo data.
 */
export function isDemo(): boolean {
  if (typeof window === 'undefined') return false
  if (!env.configured) return true
  const params = new URLSearchParams(window.location.search)
  try {
    if (params.has('demo')) sessionStorage.setItem(DEMO_KEY, '1')
    if (params.has('live')) sessionStorage.removeItem(DEMO_KEY)
    return sessionStorage.getItem(DEMO_KEY) === '1'
  } catch {
    return params.has('demo')
  }
}
