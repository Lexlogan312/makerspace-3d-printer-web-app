import { useQuery } from '@tanstack/react-query'
import { isDemo } from '../lib/env'
import { supabase } from '../lib/supabase'
import { BACKUP_REFETCH_MS } from './fleet'

/** What staff see on the board that students don't: connection problems. */
export interface StaffExtra {
  problem: string | null
}

async function fetchExtras(): Promise<Map<string, StaffExtra>> {
  const { data, error } = await supabase.from('printer_connections').select('printer_id,last_error')
  if (error) throw error
  return new Map((data ?? []).map((c) => [c.printer_id as string, { problem: (c.last_error as string | null) ?? null }]))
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
