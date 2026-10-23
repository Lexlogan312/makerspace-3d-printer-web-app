import { useQuery } from '@tanstack/react-query'
import { isDemo } from '../lib/env'
import { supabase } from '../lib/supabase'
import { BACKUP_REFETCH_MS } from './fleet'

/** What staff see on the board that students don't: the print's file name and connection problems. */
export interface StaffExtra {
  job: string | null
  problem: string | null
}

async function fetchExtras(): Promise<Map<string, StaffExtra>> {
  const [jobs, connections] = await Promise.all([
    supabase.from('print_jobs').select('printer_id,job_name').is('ended_at', null),
    supabase.from('printer_connections').select('printer_id,last_error'),
  ])
  if (jobs.error) throw jobs.error
  if (connections.error) throw connections.error
  const out = new Map<string, StaffExtra>()
  for (const c of connections.data ?? []) out.set(c.printer_id as string, { job: null, problem: (c.last_error as string | null) ?? null })
  for (const j of jobs.data ?? []) {
    const id = j.printer_id as string
    out.set(id, { problem: out.get(id)?.problem ?? null, job: (j.job_name as string | null) ?? null })
  }
  return out
}

/**
 * Staff extras for the board, only for signed-in admins (row-level security decides; students get
 * nothing). Not in demo mode, so the demo board stays exactly what students see.
 */
export function useStaffExtras(enabled: boolean) {
  return useQuery({
    queryKey: ['staff-extras'],
    queryFn: fetchExtras,
    enabled: enabled && !isDemo(),
    refetchInterval: BACKUP_REFETCH_MS, // changes arrive through useStaffLive
    staleTime: 15_000,
  })
}
