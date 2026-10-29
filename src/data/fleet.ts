import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { isDemo } from '../lib/env'
import { supabase } from '../lib/supabase'
import type { PrinterStatusRow, PublicPrinter } from '../lib/types'
import { demoFleet } from './demo'

export const FLEET_KEY = ['fleet'] as const

/**
 * Realtime delivers every change as it happens; this timed re-download is only a safety net for
 * anything it missed (a dropped connection, say). Pages also re-download when their tab regains focus.
 */
export const BACKUP_REFETCH_MS = 5 * 60_000

// Explicit columns: the board only ever asks for what students are allowed to see.
const PUBLIC_COLUMNS =
  'id,label,model,maintenance_status,status_note,filament_color,filament_color_name,filament_type,' +
  'status:printer_status(printer_id,gcode_state,mc_percent,mc_remaining_time,layer_num,' +
  'total_layer_num,nozzle_temper,bed_temper,wifi_signal,is_online,last_seen,print_error,snapshot_at,job_name)'

async function fetchFleet(): Promise<PublicPrinter[]> {
  if (isDemo()) return demoFleet()
  const { data, error } = await supabase
    .from('printers')
    .select(PUBLIC_COLUMNS)
    .neq('maintenance_status', 'offline_permanent')
    .order('label')
  if (error) throw error
  return (data ?? []).map((row) => {
    const r = row as unknown as PublicPrinter & { status: PrinterStatusRow | PrinterStatusRow[] | null }
    // One-to-one embeds come back as an object (older PostgREST: a one-item list).
    const status = Array.isArray(r.status) ? (r.status[0] ?? null) : r.status
    return { ...r, status }
  })
}

export type LiveState = 'connecting' | 'live' | 'reconnecting' | 'demo'

/**
 * The fleet, kept live: one fetch, then Supabase Realtime patches each printer as the relay
 * writes it. A slow background refetch (BACKUP_REFETCH_MS) covers anything Realtime missed.
 */
export function useFleet() {
  const qc = useQueryClient()
  const demo = isDemo()
  const [live, setLive] = useState<LiveState>(demo ? 'demo' : 'connecting')

  const query = useQuery({
    queryKey: FLEET_KEY,
    queryFn: fetchFleet,
    refetchInterval: demo ? 5000 : BACKUP_REFETCH_MS,
    refetchOnWindowFocus: true,
    retry: (count) => count < 6,
    retryDelay: (attempt) => Math.min(30_000, 1000 * 2 ** attempt),
  })

  useEffect(() => {
    if (demo) return
    const channel = supabase
      .channel('fleet-status')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'printer_status' }, (payload) => {
        const row = payload.new as PrinterStatusRow
        if (!row?.printer_id) return
        qc.setQueryData<PublicPrinter[]>(FLEET_KEY, (old) =>
          old?.map((p) => (p.id === row.printer_id ? { ...p, status: { ...p.status, ...row } } : p)),
        )
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'printers' }, () => {
        // Renames, maintenance changes, filament swaps: refetch the list.
        void qc.invalidateQueries({ queryKey: FLEET_KEY })
      })
      .subscribe((status) => {
        if (status === 'SUBSCRIBED') setLive('live')
        else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') setLive('reconnecting')
      })
    return () => {
      void supabase.removeChannel(channel)
    }
  }, [demo, qc])

  return { ...query, live }
}

/** Re-render on an interval so countdowns and "x min ago" stay current between updates. */
export function useNow(intervalMs = 15_000): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs)
    const onVisible = () => document.visibilityState === 'visible' && setNow(new Date())
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearInterval(id)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [intervalMs])
  return now
}
