import { clock, duration } from './format'
import type { Phase, PrinterView } from './printers'

/** Color family for a state: open (green), busy (amber), alert (red), idle (gray). */
export type Tone = 'open' | 'busy' | 'alert' | 'idle'

/** A state's color as a CSS variable, for washes and bars (the --spill variable). */
export const TONE_COLOR: Record<Tone, string> = {
  open: 'var(--open)',
  busy: 'var(--busy)',
  alert: 'var(--alert)',
  idle: 'transparent',
}

export interface PhaseLook {
  /** What a screen reader says for the state. */
  name: string
  /** The short status label (a word or two). */
  label: string
  tone: Tone
  /** The card's headline when there's no time to show. Never repeats the label. */
  headline: string
  /** Minutes left, when the printer is working on a print and knows. */
  minutesLeft: number | null
  /** One supporting line: when it finishes, since when it's offline, and so on. */
  detail: string | null
}

export function look(v: PrinterView, now: Date): PhaseLook {
  const finish = v.finishAt ? `Done ${clock(v.finishAt, now)}` : null
  const left = v.minutesLeft
  switch (v.phase) {
    case 'open':
      return { name: 'Open', label: 'Open', tone: 'open', headline: 'Ready to print', minutesLeft: null, detail: null }
    case 'preparing':
      return { name: 'Starting a print', label: 'Starting', tone: 'busy', headline: 'Heating up', minutesLeft: left || null, detail: finish }
    case 'printing':
      return { name: 'Printing', label: 'Printing', tone: 'busy', headline: 'Time left not known yet', minutesLeft: left, detail: finish }
    case 'paused':
      return {
        name: 'Paused', label: 'Paused', tone: 'busy', headline: 'Waiting to resume', minutesLeft: left,
        detail: v.progress != null ? `Paused at ${Math.round(v.progress)}%` : null,
      }
    case 'error':
      return { name: 'Needs attention', label: 'Needs attention', tone: 'alert', headline: 'Stopped with an error', minutesLeft: null, detail: 'Ask makerspace staff' }
    case 'offline':
      return {
        name: 'Offline', label: 'Offline', tone: 'idle', headline: 'No signal',
        minutesLeft: null, detail: v.lastSeen ? `Last seen ${clock(v.lastSeen, now)}` : null,
      }
    case 'maintenance':
      return {
        name: 'Out of service', label: 'Out of service', tone: 'idle', headline: 'Being serviced',
        minutesLeft: null, detail: v.printer.status_note || 'Staff are working on it',
      }
    case 'reserved':
      return {
        name: 'Reserved', label: 'Reserved', tone: 'idle', headline: 'Reserved by staff',
        minutesLeft: null, detail: v.printer.status_note || 'Ask makerspace staff',
      }
  }
}

/** Busy states show a time and a progress bar instead of a headline. */
export const isWorking = (v: PrinterView) => v.phase === 'printing' || v.phase === 'preparing' || v.phase === 'paused'

/** Full sentence for a tile's accessible name. */
export function spoken(v: PrinterView, now: Date): string {
  const l = look(v, now)
  const parts = [v.printer.label, l.name]
  if (v.minutesLeft != null && isWorking(v)) {
    parts.push(`${duration(v.minutesLeft)} left`)
  }
  if (v.progress != null && (v.phase === 'printing' || v.phase === 'preparing')) parts.push(`${Math.round(v.progress)}% done`)
  if (!isWorking(v)) parts.push(l.headline)
  if (l.detail) parts.push(l.detail)
  if (isWorking(v) && v.printer.status?.job_name) parts.push(`File ${v.printer.status.job_name}`)
  const f = filamentText(v)
  if (f) parts.push(f)
  if (v.printer.status?.snapshot_at && v.phase !== 'offline' && v.phase !== 'maintenance') {
    parts.push('Camera photo in details')
  }
  return parts.join('. ')
}

export function filamentText(v: PrinterView): string | null {
  const { filament_color_name: name, filament_type: type } = v.printer
  if (!name && !type) return null
  return [name, type].filter(Boolean).join(' ')
}

export const PHASE_FILTER_LABEL: Record<Phase, string> = {
  open: 'Open',
  preparing: 'Printing',
  printing: 'Printing',
  paused: 'Paused',
  error: 'Needs attention',
  offline: 'Offline',
  maintenance: 'Out of service',
  reserved: 'Reserved',
}
