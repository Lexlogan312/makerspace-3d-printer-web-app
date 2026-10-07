import { clock, duration, readout } from './format'
import type { Phase, PrinterView } from './printers'

export type Tone = 'green' | 'amber' | 'red' | 'dim'

export interface PhaseLook {
  /** What a screen reader says for the state. */
  name: string
  /** LED window content: a time (seven-segment) or a word (fourteen-segment). */
  window: { kind: 'time'; text: string } | { kind: 'word'; text: string }
  tone: Tone
  /** The one line under the window. Never repeats what the window already says. */
  detail: string
}

export function look(v: PrinterView, now: Date): PhaseLook {
  const finish = v.finishAt ? `Done around ${clock(v.finishAt, now)}` : null
  const time = v.minutesLeft != null ? readout(v.minutesLeft) : null
  switch (v.phase) {
    case 'open':
      return { name: 'Open', window: { kind: 'word', text: 'OPEN' }, tone: 'green', detail: 'Ready to print' }
    case 'check-plate': {
      const state = v.printer.status?.gcode_state
      const detail = v.cancelled
        ? 'Last print was cancelled. Check the plate.'
        : state === 'FAILED'
          ? 'Last print stopped early. Check the plate.'
          : 'Finished. Check the plate is clear.'
      return { name: 'Open, check the plate', window: { kind: 'word', text: 'OPEN' }, tone: 'green', detail }
    }
    case 'preparing':
      return {
        name: 'Starting a print',
        window: time && v.minutesLeft ? { kind: 'time', text: time } : { kind: 'word', text: 'PREP' },
        tone: 'amber',
        detail: finish ? `Heating up. ${finish}` : 'Heating up to start a print',
      }
    case 'printing':
      return {
        name: 'Printing',
        window: time ? { kind: 'time', text: time } : { kind: 'word', text: 'BUSY' },
        tone: 'amber',
        detail: finish ?? 'Printing',
      }
    case 'paused':
      return {
        name: 'Paused',
        window: time ? { kind: 'time', text: time } : { kind: 'word', text: 'HOLD' },
        tone: 'amber',
        detail: v.progress != null ? `Paused at ${Math.round(v.progress)}%` : 'Paused',
      }
    case 'error':
      return { name: 'Needs attention', window: { kind: 'word', text: 'ERR' }, tone: 'red', detail: 'Stopped with an error. Ask staff.' }
    case 'offline':
      return {
        name: 'Offline',
        window: { kind: 'word', text: 'OFF' },
        tone: 'dim',
        detail: v.lastSeen ? `No signal since ${clock(v.lastSeen, now)}` : 'No signal from this printer',
      }
    case 'maintenance':
      return { name: 'Out of service', window: { kind: 'word', text: 'OUT' }, tone: 'dim', detail: 'Staff are working on it' }
  }
}

/** Full sentence for a tile's accessible name. */
export function spoken(v: PrinterView, now: Date): string {
  const l = look(v, now)
  const parts = [v.printer.label, l.name]
  if (v.minutesLeft != null && (v.phase === 'printing' || v.phase === 'preparing' || v.phase === 'paused')) {
    parts.push(`${duration(v.minutesLeft)} left`)
  }
  parts.push(l.detail)
  const f = filamentText(v)
  if (f) parts.push(f)
  return parts.join('. ')
}

export function filamentText(v: PrinterView): string | null {
  const { filament_color_name: name, filament_type: type } = v.printer
  if (!name && !type) return null
  return [name, type].filter(Boolean).join(' ')
}

export const PHASE_FILTER_LABEL: Record<Phase, string> = {
  open: 'Open',
  'check-plate': 'Open',
  preparing: 'Printing',
  printing: 'Printing',
  paused: 'Paused',
  error: 'Needs attention',
  offline: 'Offline',
  maintenance: 'Out of service',
}
