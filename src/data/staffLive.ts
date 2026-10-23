import { useQueryClient } from '@tanstack/react-query'
import { useEffect } from 'react'
import { isDemo } from '../lib/env'
import { supabase } from '../lib/supabase'
import type { Heartbeat, PrinterStatusRow, StaffPrinter } from '../lib/types'

/**
 * Live updates for staff data, the same way the board gets its own: Supabase Realtime sends each
 * change the relay writes (tables added in the relay repo's sql/10_staff_realtime.sql), and only
 * staff receive them (row-level security). Small, frequent changes are patched straight into the
 * cache; rarer ones (a job starting or ending, a connection problem) trigger a re-download.
 */
export function useStaffLive(enabled: boolean) {
  const qc = useQueryClient()
  useEffect(() => {
    if (!enabled || isDemo()) return
    const refresh = (...keys: string[]) => {
      for (const key of keys) void qc.invalidateQueries({ queryKey: [key] })
    }
    const changes = { event: '*', schema: 'public' } as const
    const channel = supabase
      .channel('staff-live')
      .on('postgres_changes', { ...changes, table: 'printer_status' }, (payload) => {
        const row = payload.new as PrinterStatusRow
        if (!row?.printer_id) return
        qc.setQueryData<StaffPrinter[]>(['staff-fleet'], (old) =>
          old?.map((p) => (p.id === row.printer_id ? { ...p, status: { ...p.status, ...row } } : p)),
        )
      })
      .on('postgres_changes', { ...changes, table: 'printers' }, () => refresh('staff-fleet'))
      .on('postgres_changes', { ...changes, table: 'printer_connections' }, () => refresh('staff-fleet', 'staff-extras'))
      .on('postgres_changes', { ...changes, table: 'print_jobs' }, () => refresh('staff-fleet', 'staff-extras', 'jobs'))
      .on('postgres_changes', { ...changes, table: 'discovered_printers' }, () => refresh('discovered'))
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'relay_heartbeats' }, (payload) => {
        const row = payload.new as Heartbeat
        if (row?.ts) qc.setQueryData<Heartbeat | null>(['heartbeat'], row)
      })
      .subscribe()
    return () => {
      void supabase.removeChannel(channel)
    }
  }, [enabled, qc])
}
