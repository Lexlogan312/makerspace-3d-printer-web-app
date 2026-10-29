import type { Phase } from '../lib/printers'
import { hoursMinutes } from '../lib/format'
import type { Tone } from '../lib/phase'
import { Lamp } from './Lamp'

const DOT: Record<Tone, string> = { open: 'bg-open', busy: 'bg-busy', alert: 'bg-alert', idle: 'bg-idle' }

const PILL: Record<Phase, string> = {
  open: 'ring-[color-mix(in_oklab,var(--open)_55%,transparent)] text-open-ink',
  preparing: 'ring-[color-mix(in_oklab,var(--busy)_55%,transparent)] text-busy-ink',
  printing: 'ring-[color-mix(in_oklab,var(--busy)_55%,transparent)] text-busy-ink',
  paused: 'ring-[color-mix(in_oklab,var(--busy)_40%,transparent)] text-busy-ink',
  error: 'ring-[color-mix(in_oklab,var(--alert)_55%,transparent)] text-alert-ink',
  offline: 'ring-line-strong text-idle-ink',
  maintenance: 'ring-line-strong text-idle-ink',
  reserved: 'ring-line-strong text-idle-ink',
}

/**
 * A printer's state as an outlined pill with a dot and a word, the same on the board and in the
 * staff area. The word always names the state, so color is never the only signal; the dot is
 * hollow when paused and struck through when unavailable.
 */
export function StatusLine({ phase, label, size = 'sm' }: { phase: Phase; label: string; size?: 'sm' | 'md' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full font-semibold ring-1 ring-inset ${PILL[phase]} ${
        size === 'md' ? 'h-7 px-2.5 text-[0.8125rem]' : 'h-6 px-2 text-xs'
      }`}
    >
      <Lamp phase={phase} size={size === 'md' ? 8 : 7} />
      {label}
    </span>
  )
}

/** "34 min" or "1 h 06 min": big tabular numbers, small units. Visual only; callers give the spoken text. */
export function TimeLeft({ minutes, className = '' }: { minutes: number; className?: string }) {
  const { h, m } = hoursMinutes(minutes)
  const unit = 'ml-[0.14em] mr-[0.4em] text-[max(0.46em,0.75rem)] font-medium tracking-normal text-ink-3 last:mr-0'
  return (
    <span aria-hidden="true" className={`tabular inline-flex items-baseline font-semibold leading-none tracking-[-0.035em] text-ink ${className}`}>
      {h > 0 && (
        <>
          {h}
          <span className={unit}>h</span>
        </>
      )}
      {h > 0 ? String(m).padStart(2, '0') : m}
      <span className={unit}>min</span>
    </span>
  )
}

/** A thin rounded progress line. */
export function Progress({ value, tone = 'busy', className = '' }: { value: number | null; tone?: Tone; className?: string }) {
  const pct = value == null ? 0 : Math.max(0, Math.min(100, value))
  return (
    <span
      className={`block h-1.5 w-full overflow-hidden rounded-full bg-tint-2 ${className}`}
      {...(value != null
        ? { role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(pct), 'aria-label': 'Print progress' }
        : { 'aria-hidden': true })}
    >
      <span className={`block h-full rounded-full transition-[width] duration-700 ease-out ${DOT[tone]}`} style={{ width: `${pct}%` }} />
    </span>
  )
}
