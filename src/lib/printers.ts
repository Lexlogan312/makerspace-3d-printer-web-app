import { errorInfo, type ErrorInfo } from './errors'
import type { PublicPrinter } from './types'

/**
 * What a printer means to someone looking for a free one. Derived from gcode_state, the
 * online flag, how fresh the data is, and the staff-set maintenance status.
 */
export type Phase =
  | 'open' //          idle, finished or stopped: free to use
  | 'preparing' //     heating, leveling, about to print
  | 'printing'
  | 'paused'
  | 'error' //         stopped and needs staff
  | 'offline' //       no signal, or no update for a while
  | 'maintenance' //   staff marked it out of service
  | 'reserved' //      staff reserved it (for a class, say)

export interface PrinterView {
  printer: PublicPrinter
  phase: Phase
  /** Minutes until the print finishes, counted down from the last report. */
  minutesLeft: number | null
  finishAt: Date | null
  progress: number | null // 0-100
  lastSeen: Date | null
  /** Why a paused printer stopped (an error, or someone loading filament). */
  error: ErrorInfo | null
}

/** The relay re-sends every printer at least every 30 s, so older than this means trouble. */
export const STALE_AFTER_MS = 3 * 60 * 1000
const ACTIVE = new Set(['PREPARE', 'SLICING', 'RUNNING'])

export function describe(printer: PublicPrinter, now: Date): PrinterView {
  const s = printer.status
  const lastSeen = s?.last_seen ? new Date(s.last_seen) : null
  const base: PrinterView = {
    printer,
    phase: 'offline',
    minutesLeft: null,
    finishAt: null,
    progress: null,
    lastSeen,
    error: null,
  }

  if (printer.maintenance_status === 'reserved') return { ...base, phase: 'reserved' }
  if (printer.maintenance_status !== 'operational') return { ...base, phase: 'maintenance' }
  if (!s || !lastSeen) return base
  const stale = now.getTime() - lastSeen.getTime() > STALE_AFTER_MS
  if (!s.is_online || stale) return base

  const state = (s.gcode_state ?? '').toUpperCase()
  const error = errorInfo(s.print_error)

  if (state === 'RUNNING' || state === 'PREPARE' || state === 'SLICING' || state === 'PAUSE') {
    const elapsedMin = (now.getTime() - lastSeen.getTime()) / 60000
    const remaining = s.mc_remaining_time
    // Paused prints don't count down.
    const minutesLeft =
      remaining == null ? null : state === 'PAUSE' ? remaining : Math.max(0, Math.round(remaining - elapsedMin))
    const finishAt =
      remaining == null || state === 'PAUSE' ? null : new Date(lastSeen.getTime() + remaining * 60000)
    const progress = s.mc_percent == null ? null : Math.max(0, Math.min(100, s.mc_percent))
    // A pause with an error needs attention, unless it's someone loading filament or a cancel.
    const fault = state === 'PAUSE' && error != null && error.category !== 'loading' && error.category !== 'canceled'
    const phase: Phase =
      state === 'PAUSE' ? (fault ? 'error' : 'paused') : ACTIVE.has(state) && state !== 'RUNNING' ? 'preparing' : 'printing'
    return { ...base, phase, minutesLeft, finishAt, progress, error: state === 'PAUSE' ? error : null }
  }

  // Idle, finished, failed and canceled all mean the machine is free.
  return { ...base, phase: 'open' }
}

/** Free to walk up to and use. */
export const isAvailable = (v: PrinterView) => v.phase === 'open'
export const isBusy = (v: PrinterView) => v.phase === 'printing' || v.phase === 'preparing' || v.phase === 'paused'
export const isOut = (v: PrinterView) => v.phase === 'offline' || v.phase === 'maintenance' || v.phase === 'reserved' || v.phase === 'error'

const PHASE_ORDER: Record<Phase, number> = {
  open: 0,
  preparing: 2,
  printing: 2,
  paused: 3,
  error: 4,
  reserved: 5,
  offline: 6,
  maintenance: 7,
}

const byLabel = (a: PrinterView, b: PrinterView) =>
  a.printer.label.localeCompare(b.printer.label, undefined, { numeric: true, sensitivity: 'base' })

/** Open machines first, then whatever frees up soonest; out-of-service last. */
export function sortViews(views: PrinterView[]): PrinterView[] {
  return [...views].sort((a, b) => {
    const p = PHASE_ORDER[a.phase] - PHASE_ORDER[b.phase]
    if (p !== 0) return p
    if (a.minutesLeft != null && b.minutesLeft != null && a.minutesLeft !== b.minutesLeft) {
      return a.minutesLeft - b.minutesLeft
    }
    return byLabel(a, b)
  })
}

export interface ViewGroup {
  id: 'open' | 'busy' | 'out'
  label: string
  views: PrinterView[]
}

/**
 * The board's three sections, always in this order: open (by name), printing (soonest finish
 * first), unavailable (faults first).
 */
export function groupViews(views: PrinterView[]): ViewGroup[] {
  const groups: ViewGroup[] = [
    { id: 'open', label: 'Open', views: sortViews(views.filter(isAvailable)) },
    { id: 'busy', label: 'Printing', views: sortViews(views.filter(isBusy)) },
    { id: 'out', label: 'Unavailable', views: sortViews(views.filter((v) => !isAvailable(v) && !isBusy(v))) },
  ]
  return groups.filter((g) => g.views.length > 0)
}

export interface FleetSummary {
  total: number
  available: number
  busy: number
  out: number
  /** The busy printer expected to free up first (when none are available). */
  nextFree: PrinterView | null
  /** Most recent report from any printer: how fresh the whole board is. */
  latestUpdate: Date | null
}

export function summarize(views: PrinterView[]): FleetSummary {
  const busy = views.filter(isBusy)
  const nextFree =
    busy
      .filter((v) => v.phase !== 'paused' && v.minutesLeft != null)
      .sort((a, b) => (a.minutesLeft ?? 0) - (b.minutesLeft ?? 0))[0] ?? null
  const latest = views.reduce<Date | null>(
    (acc, v) => (v.lastSeen && (!acc || v.lastSeen > acc) ? v.lastSeen : acc),
    null,
  )
  return {
    total: views.length,
    available: views.filter(isAvailable).length,
    busy: busy.length,
    out: views.filter(isOut).length,
    nextFree,
    latestUpdate: latest,
  }
}

export type StatusFilter = 'all' | 'available' | 'busy'

export function filterViews(views: PrinterView[], status: StatusFilter, color: string | null): PrinterView[] {
  return views.filter((v) => {
    if (status === 'available' && !isAvailable(v)) return false
    if (status === 'busy' && !isBusy(v)) return false
    if (color && (v.printer.filament_color_name ?? 'Unknown') !== color) return false
    return true
  })
}

export interface ColorOption {
  name: string
  hex: string | null
  count: number
}

/** The filament colors currently loaded across the fleet, most common first. */
export function loadedColors(views: PrinterView[]): ColorOption[] {
  const map = new Map<string, ColorOption>()
  for (const v of views) {
    if (v.phase === 'maintenance' || v.phase === 'reserved') continue
    const name = v.printer.filament_color_name
    if (!name) continue
    const entry = map.get(name) ?? { name, hex: v.printer.filament_color, count: 0 }
    entry.count += 1
    map.set(name, entry)
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
}

/** Printing printers that will free up, soonest first (paused ones don't count down). */
export function freeingUp(views: PrinterView[]): PrinterView[] {
  return views
    .filter((v) => (v.phase === 'printing' || v.phase === 'preparing') && v.minutesLeft != null)
    .sort((a, b) => (a.minutesLeft ?? 0) - (b.minutesLeft ?? 0))
}

/** Printers whose name contains the search text (case and accents ignored). */
export function searchViews(views: PrinterView[], query: string): PrinterView[] {
  const fold = (t: string) => t.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const q = fold(query.trim())
  return q ? views.filter((v) => fold(v.printer.label).includes(q)) : views
}
