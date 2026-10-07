import { WarningIcon } from '@phosphor-icons/react'
import type { CSSProperties, ReactNode } from 'react'
import { Readout } from '../../components/Readout'
import { clock, duration, readout } from '../../lib/format'
import { STALE_AFTER_MS, type FleetSummary, type Phase, type PrinterView } from '../../lib/printers'

/** One light per machine. Form carries state as well as colour: solid, hollow, or dark. */
const LIGHT: Record<Phase, string> = {
  open: 'lamp-glow bg-open text-open',
  preparing: 'lamp-glow bg-busy text-busy',
  printing: 'lamp-glow bg-busy text-busy',
  paused: 'ring-[1.5px] ring-inset ring-busy',
  error: 'lamp-glow bg-alert text-alert',
  offline: 'bg-tint-2',
  maintenance: 'bg-tint-2',
}

/**
 * The counter in the top panel: how many machines are open, read like the laundry room's
 * "washers available" sign, a row of lights for the whole fleet, and which print finishes next.
 * Sits in the frosted ConsoleTop panel.
 */
export function ConsoleBand({
  summary,
  views,
  now,
  status,
  onOpen,
}: {
  summary: FleetSummary
  views: PrinterView[]
  now: Date
  /** The live/updated badge, shown at the end of the fleet lights. */
  status?: ReactNode
  onOpen?: (id: string) => void
}) {
  const { total, available, busy, out, latestUpdate } = summary
  // The prints that free a machine up soonest (paused ones don't count down).
  const upNext = views
    .filter((v) => (v.phase === 'printing' || v.phase === 'preparing') && v.minutesLeft != null)
    .sort((a, b) => (a.minutesLeft ?? 0) - (b.minutesLeft ?? 0))
    .slice(0, 3)
  const allStale = latestUpdate != null && now.getTime() - latestUpdate.getTime() > STALE_AFTER_MS
  const none = available === 0

  const breakdown = [`of ${total}`, busy ? `${busy} printing` : null, out ? `${out} unavailable` : null]
    .filter(Boolean)
    .join(', ')

  return (
    <section aria-label="Printer availability" className="flex flex-col gap-5">
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="window-lit grid min-w-[6.5rem] shrink-0 place-items-center rounded-[16px] px-3.5 py-3 sm:min-w-[9.5rem] sm:px-5 sm:py-4"
              style={{ '--spill': none ? 'transparent' : 'var(--led-green)' } as CSSProperties}
            >
              <Readout kind="time" text={String(available).padStart(2, '0')} tone={none ? 'dim' : 'green'} className="text-[3.4rem] sm:text-[4.75rem]" />
            </span>
            <div className="min-w-0">
              <h1 className="text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[2.5rem]" aria-live="polite">
                <span className="sr-only">{available} </span>
                {available === 1 ? 'printer open' : 'printers open'}
              </h1>
              <p className="mt-1.5 text-sm text-ink-2 sm:text-[0.9375rem]">
                {breakdown}.
              </p>
            </div>
          </div>

          {/* The whole fleet at a glance, in board order. The counts above say the same in words. */}
          <div className="flex items-center gap-4">
            <div aria-hidden="true" className="flex h-2.5 min-w-0 flex-1 gap-1 sm:gap-1.5">
              {views.map((v) => (
                <span key={v.printer.id} className={`min-w-1 flex-1 rounded-full ${LIGHT[v.phase]}`} />
              ))}
            </div>
            {status}
          </div>
        </div>

        {upNext.length > 0 && (
          <div className="flex flex-col gap-1.5 rounded-[20px] bg-tint-1 p-2 ring-1 ring-inset ring-hair md:w-[23rem]">
            <h2 className="px-2 pt-1 text-[0.8125rem] font-medium text-ink-2">{none ? 'Next to free up' : 'Next to finish'}</h2>
            <ul className="flex flex-col gap-1">
              {upNext.map((v, i) => (
                <li key={v.printer.id} className={i === 2 ? 'hidden sm:block' : ''}>
                  <button
                    type="button"
                    onClick={() => onOpen?.(v.printer.id)}
                    className="flex w-full items-center gap-3 rounded-[14px] p-1.5 pr-2.5 text-left transition-colors hover:bg-tint-1"
                  >
                    <span className="window-lit grid w-[4.6rem] shrink-0 place-items-end rounded-[10px] px-2 py-1.5" style={{ '--spill': 'var(--led)' } as CSSProperties}>
                      <Readout kind="time" text={readout(v.minutesLeft ?? 0)} tone="amber" className="text-[1.3rem]" />
                    </span>
                    <span className="min-w-0 flex-1 text-sm leading-snug">
                      <span className="block truncate font-medium">{v.printer.label}</span>
                      <span className="block truncate text-ink-2">
                        {v.finishAt ? `Done around ${clock(v.finishAt, now)}` : 'Finishing up'}
                        <span className="sr-only">, {duration(v.minutesLeft ?? 0)} left</span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {allStale && latestUpdate && (
        <p role="status" className="flex items-start gap-2 rounded-[14px] bg-tint-1 px-3.5 py-3 text-sm ring-1 ring-inset ring-led/40">
          <WarningIcon size={18} weight="fill" className="mt-px shrink-0 text-led" />
          <span>The printers haven't reported since {clock(latestUpdate, now)}, so this may be out of date.</span>
        </p>
      )}
    </section>
  )
}
