import { isDemo } from './env'
import { supabase } from './supabase'

const BUCKET = 'printer-snapshots'
/** The relay takes a photo every minute while printing; older than this means it stopped. */
const FRESH_FOR_MS = 10 * 60_000

/** Public URL of a printer's latest photo. `?v=` makes every new photo a new URL, so no cache shows an old one. */
export function snapshotUrl(printerId: string, takenAt: string): string {
  if (isDemo()) return '/demo-snapshot.jpg' // an illustration, not a real camera photo
  const { data } = supabase.storage.from(BUCKET).getPublicUrl(`${printerId}.jpg`)
  return `${data.publicUrl}?v=${encodeURIComponent(takenAt)}`
}

/** A photo worth showing: recent enough to say something about the print right now. */
export function freshSnapshot(takenAt: string | null | undefined, now: Date): string | null {
  if (!takenAt) return null
  return now.getTime() - new Date(takenAt).getTime() <= FRESH_FOR_MS ? takenAt : null
}
