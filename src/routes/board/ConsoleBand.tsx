import { WarningIcon } from '@phosphor-icons/react'
import { Readout } from '../../components/Readout'
import { clock, readout } from '../../lib/format'
import { STALE_AFTER_MS, type FleetSummary } from '../../lib/printers'

/**
 * The steel console band: how many machines are open, read like the laundry room's
 * "washers available" counter, and which print finishes next.
 */
export function ConsoleBand({ summary, now }: { summary: FleetSummary; now: Date }) {
  const { total, available, busy, out, checkPlate, nextFree, latestUpdate } = summary
  const allStale = latestUpdate != null && now.getTime() - latestUpdate.getTime() > STALE_AFTER_MS
  const none = available === 0

  const breakdown = [
    `of ${total}`,
    busy ? `${busy} printing` : null,
    out ? `${out} unavailable` : null,
  ]
    .filter(Boolean)
    .join(', ')

  return (
    <section
      aria-label="Printer availability"
      className="overflow-hidden rounded-[var(--radius-tile)] bg-console text-console-ink shadow-tile"
    >
      <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-8">
        <div className="flex items-center gap-4 sm:gap-5">
          <span className="grid min-w-[5.5rem] shrink-0 place-items-center rounded-[var(--radius-window)] bg-window px-3 py-2.5 sm:min-w-[7rem] sm:py-3">
            <Readout kind="time" text={String(available).padStart(2, '0')} tone={none ? 'dim' : 'green'} className="text-[2.75rem] sm:text-[3.5rem]" />
          </span>
          <div className="min-w-0">
            <h1 className="text-[1.375rem] font-semibold leading-tight tracking-[-0.02em] sm:text-[1.75rem]" aria-live="polite">
              <span className="sr-only">{available} </span>
              {available === 1 ? 'printer open' : 'printers open'}
            </h1>
            <p className="mt-1 text-sm text-console-ink-2">
              {breakdown}.
              {checkPlate > 0 && !none ? ` ${checkPlate} just finished: check the plate.` : ''}
            </p>
          </div>
        </div>

        {nextFree && nextFree.finishAt && nextFree.minutesLeft != null && (
          <div className="flex items-center gap-3 border-t border-white/10 pt-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <span className="rounded-[var(--radius-window)] bg-window px-2.5 py-2">
              <Readout kind="time" text={readout(nextFree.minutesLeft)} tone="amber" className="text-[1.35rem]" />
            </span>
            <p className="min-w-0 text-sm leading-snug">
              <span className="block text-console-ink-2">{none ? 'Next one frees up' : 'Next to finish'}</span>
              <span className="block truncate font-medium">
                {nextFree.printer.label}, around {clock(nextFree.finishAt, now)}
              </span>
            </p>
          </div>
        )}
      </div>

      {allStale && latestUpdate && (
        <p role="status" className="flex items-start gap-2 border-t border-white/10 bg-console-2 px-4 py-3 text-sm sm:px-5">
          <WarningIcon size={18} weight="fill" className="mt-px shrink-0 text-led" />
          <span>
            The printers haven't reported since {clock(latestUpdate, now)}, so this may be out of date.
          </span>
        </p>
      )}
    </section>
  )
}
