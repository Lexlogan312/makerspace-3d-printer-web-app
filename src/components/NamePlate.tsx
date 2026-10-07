import type { ReactNode } from 'react'

/**
 * The machine's name, set on its own plate in the control strip: the part a washer's number
 * plays in a laundry room. Built from layout (an inset field with a rule), never an LED face.
 */
export function NamePlate({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex min-w-0 max-w-full rounded-[7px] border border-line bg-panel px-2 py-1 font-semibold leading-tight tracking-[-0.01em] text-ink ${className}`}
    >
      <span className="line-clamp-2 [overflow-wrap:anywhere]">{children}</span>
    </span>
  )
}
