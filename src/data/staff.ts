import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { isDemo } from '../lib/env'
import { supabase } from '../lib/supabase'
import type { DiscoveredPrinter, Heartbeat, MaintenanceStatus, PrintJob, PrinterStatusRow, StaffPrinter } from '../lib/types'
import { BACKUP_REFETCH_MS, FLEET_KEY } from './fleet'
import * as demo from './demoStaff'

/* ---------- Printers ---------- */

const STAFF_COLUMNS =
  'id,serial,label,model,maintenance_status,status_note,firmware_version,filament_color,filament_color_name,filament_type,created_at,updated_at,' +
  'connection:printer_connections(host,access_code,last_error),' +
  'status:printer_status(printer_id,gcode_state,mc_percent,mc_remaining_time,layer_num,total_layer_num,nozzle_temper,bed_temper,wifi_signal,is_online,last_seen,print_error,snapshot_at,job_name)'

const one = <T,>(v: T | T[] | null): T | null => (Array.isArray(v) ? (v[0] ?? null) : v)

async function fetchStaffFleet(): Promise<StaffPrinter[]> {
  if (isDemo()) return demo.staffFleet()
  const [printers, jobs] = await Promise.all([
    supabase.from('printers').select(STAFF_COLUMNS).order('label'),
    supabase.from('print_jobs').select('printer_id,job_name,started_at').is('ended_at', null),
  ])
  if (printers.error) throw printers.error
  if (jobs.error) throw jobs.error
  const current = new Map((jobs.data ?? []).map((j) => [j.printer_id as string, j]))
  return (printers.data ?? []).map((row) => {
    const r = row as unknown as StaffPrinter & {
      connection: StaffPrinter['connection'] | StaffPrinter['connection'][]
      status: PrinterStatusRow | PrinterStatusRow[] | null
    }
    const job = current.get(r.id)
    return {
      ...r,
      connection: one(r.connection),
      status: one(r.status),
      current_job: job ? { job_name: job.job_name, started_at: job.started_at } : null,
    }
  })
}

export const useStaffFleet = () =>
  useQuery({ queryKey: ['staff-fleet'], queryFn: fetchStaffFleet, refetchInterval: isDemo() ? 20_000 : BACKUP_REFETCH_MS })

async function fetchDiscovered(): Promise<DiscoveredPrinter[]> {
  if (isDemo()) return demo.discovered()
  const { data, error } = await supabase.from('discovered_printers').select('*').order('last_seen', { ascending: false })
  if (error) throw error
  return data ?? []
}

export const useDiscovered = () => useQuery({ queryKey: ['discovered'], queryFn: fetchDiscovered, refetchInterval: isDemo() ? 20_000 : BACKUP_REFETCH_MS })

async function fetchLatestHeartbeat(): Promise<Heartbeat | null> {
  if (isDemo()) return demo.heartbeat()
  const { data, error } = await supabase
    .from('relay_heartbeats')
    .select('ts,printers_online,max_push_latency_ms')
    .order('ts', { ascending: false })
    .limit(1)
  if (error) throw error
  return data?.[0] ?? null
}

export const useHeartbeat = () => useQuery({ queryKey: ['heartbeat'], queryFn: fetchLatestHeartbeat, refetchInterval: isDemo() ? 30_000 : BACKUP_REFETCH_MS })

/* ---------- Printer changes ---------- */

export class DemoWriteError extends Error {
  constructor() {
    super("Demo mode: changes aren't saved.")
  }
}

function useInvalidating<T>(fn: (input: T) => Promise<void>) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (input: T) => {
      if (isDemo()) throw new DemoWriteError()
      await fn(input)
    },
    onSettled: () => {
      void qc.invalidateQueries({ queryKey: ['staff-fleet'] })
      void qc.invalidateQueries({ queryKey: ['discovered'] })
      void qc.invalidateQueries({ queryKey: FLEET_KEY })
    },
  })
}

/** The note only means something with Reserved or Out of service; anything else clears it. */
function noteFor(status: MaintenanceStatus, note: string | undefined): string | null {
  const trimmed = note?.trim()
  return (status === 'reserved' || status === 'maintenance') && trimmed ? trimmed.slice(0, 120) : null
}

/** One-step status change for the quick buttons: In service, Reserved, Out of service (with an optional note). */
export function useSetPrinterStatus() {
  return useInvalidating(async (input: { id: string; status: MaintenanceStatus; note?: string }) => {
    const { error } = await supabase
      .from('printers')
      .update({ maintenance_status: input.status, status_note: noteFor(input.status, input.note) })
      .eq('id', input.id)
    if (error) throw error
  })
}

export function useUpdatePrinter() {
  return useInvalidating(
    async (input: { id: string; label: string; maintenance_status: MaintenanceStatus; status_note?: string; access_code?: string }) => {
      const { error } = await supabase
        .from('printers')
        .update({ label: input.label.trim(), maintenance_status: input.maintenance_status, status_note: noteFor(input.maintenance_status, input.status_note) })
        .eq('id', input.id)
      if (error) throw error
      if (input.access_code !== undefined) {
        const { error: e2 } = await supabase
          .from('printer_connections')
          .update({ access_code: input.access_code.trim() })
          .eq('printer_id', input.id)
        if (e2) throw e2
      }
    },
  )
}

export function useAddPrinter() {
  return useInvalidating(async (input: { serial: string; label: string; access_code: string }) => {
    // One database function adds the printer and its access code together (all or nothing).
    const { error } = await supabase.rpc('add_printer', {
      p_serial: input.serial.trim(),
      p_label: input.label.trim(),
      p_access_code: input.access_code.trim(),
    })
    if (error) throw error
  })
}

export function useDeletePrinter() {
  return useInvalidating(async (id: string) => {
    const { error } = await supabase.from('printers').delete().eq('id', id)
    if (error) throw error
  })
}

/* ---------- History ---------- */

export interface JobFilters {
  printerId: string | null
  outcome: string | null
}

export const JOBS_PAGE = 50

async function fetchJobs(filters: JobFilters, limit: number): Promise<PrintJob[]> {
  if (isDemo()) return demo.jobs(filters, limit)
  let q = supabase.from('print_jobs').select('*').order('started_at', { ascending: false }).limit(limit)
  if (filters.printerId) q = q.eq('printer_id', filters.printerId)
  if (filters.outcome === 'in_progress') q = q.is('ended_at', null)
  else if (filters.outcome) q = q.eq('outcome', filters.outcome)
  const { data, error } = await q
  if (error) throw error
  return data ?? []
}

export const useJobs = (filters: JobFilters, limit: number) =>
  useQuery({
    queryKey: ['jobs', filters, limit],
    queryFn: () => fetchJobs(filters, limit),
    placeholderData: (prev) => prev,
    refetchInterval: isDemo() ? 30_000 : BACKUP_REFETCH_MS,
  })

/* ---------- Analytics (the admin-only views from migration 02) ---------- */

export interface AnalyticsData {
  days: string[] // every day in the range, oldest first (YYYY-MM-DD)
  uptime: { day: string; minutes_up: number; minutes_total: number; uptime_percent: number; max_latency_ms: number | null; p95_latency_ms: number | null }[]
  fleet: { day: string; printing_hours: number; printer_count: number; utilization_percent: number }[]
  perPrinter: { day: string; printer_id: string | null; printer_label: string; printing_hours: number }[]
  busy: { day: string; weekday: number; hour: number; busy_printers: number }[]
  jobs: { day: string; printer_label: string; jobs_started: number; finished: number; failed: number; canceled: number; unknown: number; in_progress: number; avg_finished_minutes: number | null }[]
  filament: { day: string; filament_type: string; color_name: string; jobs: number; printing_hours: number }[]
  reliability: { day: string; printer_label: string; offline_hours: number; errors: number }[]
}

export function dayList(rangeDays: number, today = new Date()): string[] {
  const out: string[] = []
  for (let i = rangeDays - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() - i)
    out.push(localDay(d))
  }
  return out
}

export function localDay(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

const num = (v: unknown) => (v == null ? 0 : Number(v))
const numOrNull = (v: unknown) => (v == null ? null : Number(v))

async function fetchAnalytics(rangeDays: number): Promise<AnalyticsData> {
  const days = dayList(rangeDays)
  if (isDemo()) return demo.analytics(days)
  const since = days[0]
  const get = async (view: string, columns: string) => {
    const { data, error } = await supabase.from(view).select(columns).gte('day', since).order('day')
    if (error) throw error
    return (data ?? []) as unknown as Record<string, unknown>[]
  }
  const [uptime, fleet, perPrinter, busy, jobs, filament, reliability] = await Promise.all([
    get('relay_uptime_daily', 'day,minutes_up,minutes_total,uptime_percent,max_latency_ms,p95_latency_ms'),
    get('fleet_utilization_daily', 'day,printing_hours,printer_count,utilization_percent'),
    get('printer_utilization_daily', 'day,printer_id,printer_label,printing_hours'),
    get('busy_hours_daily', 'day,weekday,hour,busy_printers'),
    get('print_jobs_daily', 'day,printer_label,jobs_started,finished,failed,canceled,unknown,in_progress,avg_finished_minutes'),
    get('filament_usage_daily', 'day,filament_type,color_name,jobs,printing_hours'),
    get('printer_reliability_daily', 'day,printer_label,offline_hours,errors'),
  ])
  return {
    days,
    uptime: uptime.map((r) => ({
      day: String(r.day),
      minutes_up: num(r.minutes_up),
      minutes_total: num(r.minutes_total),
      uptime_percent: num(r.uptime_percent),
      max_latency_ms: numOrNull(r.max_latency_ms),
      p95_latency_ms: numOrNull(r.p95_latency_ms),
    })),
    fleet: fleet.map((r) => ({ day: String(r.day), printing_hours: num(r.printing_hours), printer_count: num(r.printer_count), utilization_percent: num(r.utilization_percent) })),
    perPrinter: perPrinter.map((r) => ({ day: String(r.day), printer_id: (r.printer_id as string) ?? null, printer_label: String(r.printer_label), printing_hours: num(r.printing_hours) })),
    busy: busy.map((r) => ({ day: String(r.day), weekday: num(r.weekday), hour: num(r.hour), busy_printers: num(r.busy_printers) })),
    jobs: jobs.map((r) => ({
      day: String(r.day),
      printer_label: String(r.printer_label),
      jobs_started: num(r.jobs_started),
      finished: num(r.finished),
      failed: num(r.failed),
      canceled: num(r.canceled),
      unknown: num(r.unknown),
      in_progress: num(r.in_progress),
      avg_finished_minutes: numOrNull(r.avg_finished_minutes),
    })),
    filament: filament.map((r) => ({ day: String(r.day), filament_type: String(r.filament_type), color_name: String(r.color_name), jobs: num(r.jobs), printing_hours: num(r.printing_hours) })),
    reliability: reliability.map((r) => ({ day: String(r.day), printer_label: String(r.printer_label), offline_hours: num(r.offline_hours), errors: num(r.errors) })),
  }
}

export const useAnalytics = (rangeDays: number) =>
  useQuery({
    queryKey: ['analytics', rangeDays],
    queryFn: () => fetchAnalytics(rangeDays),
    placeholderData: (prev) => prev, // keep the previous charts while a new range loads
    staleTime: 60_000,
  })
