import type { Phase } from '../lib/printers'

/**
 * The machine's status lamp. State is carried by form as well as color, so it still reads
 * in grayscale: solid = steady state, ring = paused or reserved,
 * struck = not available at all.
 */
export function Lamp({ phase, size = 10 }: { phase: Phase; size?: number }) {
  const style = { width: size, height: size }
  const base = 'relative inline-block shrink-0 rounded-full'
  switch (phase) {
    case 'open':
      return <span aria-hidden="true" style={style} className={`${base} bg-open text-open`} />
    case 'preparing':
    case 'printing':
      return <span aria-hidden="true" style={style} className={`${base} bg-busy text-busy`} />
    case 'paused':
      return <span aria-hidden="true" style={style} className={`${base} border-2 border-busy`} />
    case 'error':
      return <span aria-hidden="true" style={style} className={`${base} bg-alert text-alert`} />
    case 'reserved':
      return <span aria-hidden="true" style={style} className={`${base} border-2 border-idle`} />
    case 'offline':
    case 'maintenance':
      return (
        <span aria-hidden="true" style={style} className={`${base} border-2 border-idle`}>
          <span className="absolute left-1/2 top-1/2 h-[2px] w-[140%] -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-idle" />
        </span>
      )
  }
}
