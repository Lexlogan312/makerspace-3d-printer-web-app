import type { ReactNode } from 'react'

const TONE = {
  /** On a machine's dark glass panel. */
  glass: 'bg-white/[0.07] text-console-ink ring-white/10',
  /** On enamel (the detail sheet, staff pages). */
  enamel: 'bg-panel text-ink ring-line',
}

/**
 * The machine's name, set on its own plate: the part a washer's number plays in a laundry
 * room. Built from layout (an inset field with a rule), never an LED face.
 */
export function NamePlate({
  children,
  tone = 'enamel',
  className = '',
}: {
  children: ReactNode
  tone?: keyof typeof TONE
  className?: string
}) {
  return (
    <span
      className={`inline-flex min-w-0 max-w-full rounded-[8px] px-2 py-1 font-semibold leading-tight tracking-[-0.01em] ring-1 ring-inset ${TONE[tone]} ${className}`}
    >
      <span className="line-clamp-2 [overflow-wrap:anywhere]">{children}</span>
    </span>
  )
}
