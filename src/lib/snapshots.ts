import { useEffect } from 'react'
import { isDemo } from './env'
import { supabase } from './supabase'

const BUCKET = 'printer-snapshots'
/**
 * The relay photographs printing printers every minute and open ones every 10 minutes (and every
 * few seconds while someone watches). A photo older than this means the camera or relay stopped.
 */
const FRESH_FOR_MS = 22 * 60_000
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
 * While a printer's details are open (and the tab is visible), tell the relay through Supabase
 * Realtime Presence, so it refreshes that printer's photo every few seconds. Supabase drops the
 * entry by itself when the view closes, the tab closes or the connection is lost, and nothing here
 * is a database request. If Realtime isn't reachable, the regular photos still arrive.
 */
export function useWatchPrinter(printerId: string | null) {
  useEffect(() => {
    if (!printerId || isDemo()) return
    const channel = supabase.channel('camera-watch', { config: { presence: { key: crypto.randomUUID() } } })
    let subscribed = false
    const sync = () => {
      if (!subscribed) return
      if (document.visibilityState === 'visible') void channel.track({ printer_id: printerId })
      else void channel.untrack()
    }
    channel.subscribe((status) => {
      subscribed = status === 'SUBSCRIBED'
      sync()
    })
    document.addEventListener('visibilitychange', sync)
    return () => {
      document.removeEventListener('visibilitychange', sync)
      void supabase.removeChannel(channel)
    }
  }, [printerId])
}
