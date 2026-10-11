import { useEffect } from 'react'
import { isDemo } from './env'
import { supabase } from './supabase'

const BUCKET = 'printer-snapshots'
/**
 * The relay photographs printing printers every minute and open ones every 5 minutes (and every
 * few seconds while someone watches). A photo older than this means the camera or relay stopped.
 */
const FRESH_FOR_MS = 12 * 60_000
/** How often an open details view tells the relay someone is still watching (rows expire after 90 s). */
const WATCH_EVERY_MS = 45_000

/** Public URL of a printer's latest photo. `?v=` makes every new photo a new URL, so no cache shows an old one. */
export function snapshotUrl(printerId: string, takenAt: string): string {
  if (isDemo()) return '/demo-snapshot.jpg' // an illustration, not a real camera photo
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(`${printerId}.jpg`)
  return `${data.publicUrl}?v=${encodeURIComponent(takenAt)}`
}

/** A photo worth showing: recent enough to say something about the printer right now. */
export function freshSnapshot(takenAt: string | null | undefined, now: Date): string | null {
  if (!takenAt) return null
  return now.getTime() - new Date(takenAt).getTime() <= FRESH_FOR_MS ? takenAt : null
}

/**
 * While a printer's details are open (and the tab is visible), ask the relay for a fresh photo every
 * few seconds (sql/08_camera_live_view.sql). Failures are ignored: the regular photos still arrive.
 */
export function useWatchPrinter(printerId: string | null) {
  useEffect(() => {
    if (!printerId || isDemo()) return
    const ping = () => {
      if (document.visibilityState !== 'visible') return
      void supabase.rpc('watch_printer', { p_printer_id: printerId }).then(() => undefined)
    }
    ping()
    const id = window.setInterval(ping, WATCH_EVERY_MS)
    document.addEventListener('visibilitychange', ping)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', ping)
    }
  }, [printerId])
}
