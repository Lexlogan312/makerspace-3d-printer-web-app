import type { Tone } from '../lib/phase'

const TONE: Record<Tone, string> = {
  amber: 'text-led led-glow',
  green: 'text-led-green led-glow',
  red: 'text-led-red led-glow',
  dim: 'text-white/25',
}

/** The unlit-segment pattern behind a reading, so it looks like a real display. */
function ghostOf(kind: 'time' | 'word', text: string) {
  if (kind === 'word') return '~'.repeat(text.length)
  return text.replace(/\d/g, '8')
}

/**
 * The machine's display window: LED digits (seven-segment) or a short word (fourteen-segment)
 * over their own unlit segments. Purely visual; callers provide the accessible text.
 */
export function Readout({
  kind,
  text,
  tone,
  className = '',
}: {
  kind: 'time' | 'word'
  text: string
  tone: Tone
  className?: string
}) {
  const face = kind === 'time' ? 'led' : 'led14'
  return (
    <span aria-hidden="true" className={`relative inline-block ${face} ${className}`}>
      <span className="absolute inset-0 text-[var(--led-ghost)] [text-shadow:none]">{ghostOf(kind, text)}</span>
      <span className={`led-lit relative ${TONE[tone]}`}>{text}</span>
    </span>
  )
}

/** A strip of LED segments showing print progress (unlit when nothing is printing). */
export function SegmentBar({
  value,
  tone,
  segments = 20,
  running = false,
}: {
  value: number | null
  tone: Tone
  segments?: number
  /** The print is moving: the leading segment breathes. */
  running?: boolean
}) {
  const lit = value == null ? 0 : Math.round((value / 100) * segments)
  const on = tone === 'amber' ? 'bg-led' : tone === 'green' ? 'bg-led-green' : tone === 'red' ? 'bg-led-red' : 'bg-white/25'
  return (
    <span
      className="flex w-full gap-[2px]"
      {...(value != null
        ? { role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(value), 'aria-label': 'Print progress' }
        : { 'aria-hidden': true })}
    >
      {Array.from({ length: segments }, (_, i) => (
        <span
          key={i}
          className={`h-[5px] flex-1 rounded-[1px] ${i < lit ? on : 'bg-white/[0.07]'} ${running && i === lit - 1 ? 'seg-lead' : ''}`}
        />
      ))}
    </span>
  )
}
