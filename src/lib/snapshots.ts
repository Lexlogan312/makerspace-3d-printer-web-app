import type { RealtimeChannel } from '@supabase/supabase-js'
import { useEffect, useState } from 'react'
import { isDemo } from './env'
import { supabase } from './supabase'

const BUCKET = 'printer-snapshots'
/**
 * The relay photographs printing printers every minute while anyone has Photos on (every 10 minutes
 * otherwise), open ones every 10 minutes, and every few seconds while someone watches. A photo older
 * than this means the camera or relay stopped.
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

/** Live view stops after this long, so a details panel left open doesn't keep downloading photos. */
export const LIVE_VIEW_MS = 3 * 60_000

/*
 * What this tab tells the relay, through Supabase Realtime Presence on the channel "camera-watch":
 * which printer's details are open (the relay refreshes its photo every few seconds) and whether
 * the board's Photos switch is on (the relay photographs printing printers every minute instead of
 * every 10). One channel per tab holds both, since joining the same channel twice would clash.
 * Supabase drops the entry by itself when the tab closes or the connection is lost, and none of
 * this is a database request. If Realtime isn't reachable, the regular photos still arrive.
 */
const want: { printer: string | null; photos: boolean } = { printer: null, photos: false }
let channel: RealtimeChannel | null = null
let subscribed = false

function syncPresence() {
  if (isDemo()) return
  const wanted = want.printer != null || want.photos
  if (!wanted) {
    if (channel) void supabase.removeChannel(channel)
    channel = null
    subscribed = false
    return
  }
  if (!channel) {
    const ch = supabase.channel('camera-watch', { config: { presence: { key: crypto.randomUUID() } } })
    channel = ch
    ch.subscribe((status) => {
      if (channel !== ch) return // an old channel closing after a new one opened
      subscribed = status === 'SUBSCRIBED'
      syncPresence()
    })
    return
  }
  if (!subscribed) return
  // A hidden tab isn't looking at anything.
  if (document.visibilityState === 'visible') void channel.track({ printer_id: want.printer, photos: want.photos })
  else void channel.untrack()
}

if (typeof document !== 'undefined') document.addEventListener('visibilitychange', syncPresence)

/** While the board's Photos switch is on, ask the relay for printing photos every minute. */
export function usePhotosPresence(on: boolean) {
  useEffect(() => {
    if (!on) return
    want.photos = true
    syncPresence()
    return () => {
      want.photos = false
      syncPresence()
    }
  }, [on])
}

/**
 * While a printer's details are open (and the tab is visible), ask the relay to refresh that
 * printer's photo every few seconds.
 *
 * After LIVE_VIEW_MS the watch stops (each live photo is a download, and a forgotten tab would
 * otherwise use Storage egress all day); `resume` starts another LIVE_VIEW_MS.
 */
export function useWatchPrinter(printerId: string | null): { paused: boolean; resume: () => void } {
  const [pausedId, setPausedId] = useState<string | null>(null)
  const [round, setRound] = useState(0)
  // Closing the details forgets the pause, so opening them again starts live.
  if (printerId == null && pausedId != null) setPausedId(null)
  const paused = printerId != null && pausedId === printerId

  useEffect(() => {
    if (!printerId || paused) return
    want.printer = printerId
    syncPresence()
    const stop = window.setTimeout(() => setPausedId(printerId), LIVE_VIEW_MS)
    return () => {
      window.clearTimeout(stop)
      if (want.printer === printerId) want.printer = null
      syncPresence()
    }
  }, [printerId, paused, round])

  return {
    paused: paused && !isDemo(),
    resume: () => {
      setPausedId(null)
      setRound((r) => r + 1)
    },
  }
}
