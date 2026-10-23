import { ArrowRightIcon, CheckIcon, WarningIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { Panel } from '../../components/AppWindow'
import { TimeLeft } from '../../components/Status'
import { Swatch } from '../../components/Swatch'
import { clock, duration } from '../../lib/format'
import { freeingUp, STALE_AFTER_MS, type ColorOption, type FleetSummary, type PrinterView } from '../../lib/printers'

function Stat({ label, children, foot }: { label: string; children: ReactNode; foot?: ReactNode }) {
  return (
    <div className="glass flex min-w-0 flex-col justify-between gap-3 rounded-[20px] p-3.5 sm:rounded-[22px] sm:p-4">
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-ink-3">{label}</p>
      <div className="flex min-w-0 flex-col gap-1.5">{children}</div>
      {foot && <div className="min-w-0 text-[0.8125rem] leading-snug text-ink-2">{foot}</div>}
    </div>
  )
}

/**
 * The four summary cards at the top of the board; none repeats a panel below. `corner` holds the
 * public board's theme and sign-in buttons, tucked into the top-right card so they cost no height.
 */
export function Summary({
  summary,
  views,
  now,
  onOpen,
  corner,
  cornerWide = true,
}: {
  summary: FleetSummary
  views: PrinterView[]
  now: Date
  onOpen: (id: string) => void
  corner?: ReactNode
  /** Whether `corner` also goes in the wide layout's top-right card (not when a top bar holds it). */
  cornerWide?: boolean
}) {
  const { total, available, busy, out, latestUpdate } = summary
  const stale = latestUpdate != null && now.getTime() - latestUpdate.getTime() > STALE_AFTER_MS
  const upcoming = freeingUp(views)
  const soon = upcoming.filter((v) => (v.minutesLeft ?? 0) <= 60)
  const last = upcoming[upcoming.length - 1]
  const offline = views.filter((v) => v.phase === 'offline').length
  const serviced = views.filter((v) => v.phase === 'maintenance').length
  const attention = views.filter((v) => v.phase === 'error').length

  const big = 'tabular text-[2.75rem] font-semibold leading-none tracking-[-0.045em] sm:text-[3.25rem]'
  const bar = (
    <span aria-hidden="true" className="flex h-1.5 gap-0.5 overflow-hidden rounded-full">
      {available > 0 && <span className="rounded-full bg-open" style={{ flexGrow: available }} />}
      {busy > 0 && <span className="rounded-full bg-busy" style={{ flexGrow: busy }} />}
      {out > 0 && <span className="rounded-full bg-idle/60" style={{ flexGrow: out }} />}
    </span>
  )
  return (
    <section aria-label="Printer availability" className="flex flex-col gap-3">
      {/* Phones and tablets: one compact card. The printing section below is already ordered by
          finish time, so the schedule isn't repeated here; only the next printer to free up is. */}
      <div className="glass relative flex flex-col gap-2.5 rounded-[22px] p-4 lg:hidden">
        {corner && <div className="absolute right-1.5 top-1.5 flex items-center print:hidden">{corner}</div>}
        <h1 className="flex items-baseline gap-2 pr-24" aria-live="polite">
          <span className={`tabular text-[2.25rem] font-semibold leading-none tracking-[-0.045em] ${available ? 'text-open-ink' : 'text-ink'}`}>{available}</span>
          <span className="text-sm font-medium text-ink-2">open of {total}</span>
        </h1>
        {bar}
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] text-ink-2">
          <span className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-busy" aria-hidden="true" />
            <span className="tabular font-semibold text-ink">{busy}</span> printing
          </span>
          {out > 0 && (
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-idle" aria-hidden="true" />
              <span className="tabular font-semibold text-ink">{out}</span> unavailable
            </span>
          )}
        </p>
        {upcoming[0] && (
          <button
            type="button"
            onClick={() => onOpen(upcoming[0].printer.id)}
            className="-mx-2 -mb-1.5 flex min-w-0 items-center justify-between gap-3 rounded-xl border-t border-hair px-2 pb-1.5 pt-2.5 text-left text-[0.8125rem] text-ink-2 hover:bg-tint-1"
          >
            <span className="min-w-0 truncate">
              Next free: <span className="font-semibold text-ink">{upcoming[0].printer.label}</span>
            </span>
            <TimeLeft minutes={upcoming[0].minutesLeft ?? 0} className="shrink-0 text-base" />
            <span className="sr-only">, in {duration(upcoming[0].minutesLeft ?? 0)}</span>
          </button>
        )}
      </div>

      <div className="relative hidden grid-cols-4 gap-4 lg:grid">
        {corner && cornerWide && <div className="absolute right-1.5 top-1.5 z-10 flex items-center print:hidden sm:right-2.5 sm:top-2.5">{corner}</div>}
        <Stat label="Open now" foot={available ? 'Free to print right now' : 'None free right now'}>
          {/* One h1 per layout; only one layout is ever displayed. */}
          <h1 className="flex items-baseline gap-2" aria-live="polite">
            <span className={`${big} ${available ? 'text-open-ink' : 'text-ink'}`}>{available}</span>
            <span className="text-sm font-medium text-ink-2">of {total} printers</span>
          </h1>
          {bar}
        </Stat>

        <Stat label="Printing" foot={last?.finishAt ? <>Last one done around <span className="tabular whitespace-nowrap font-medium text-ink">{clock(last.finishAt, now)}</span></> : busy ? 'Finish times not known yet' : 'Nothing printing'}>
          <span className={`${big} text-ink`}>{busy}</span>
        </Stat>

        <Stat
          label="Within the hour"
          foot={
            upcoming[0] ? (
              <button type="button" onClick={() => onOpen(upcoming[0].printer.id)} className="rounded text-left hover:underline">
                Next: <span className="font-medium text-ink">{upcoming[0].printer.label}</span>, {duration(upcoming[0].minutesLeft ?? 0)}
              </button>
            ) : (
              'Nothing printing right now'
            )
          }
        >
          <span className="flex items-baseline gap-2">
            <span className={`${big} text-ink`}>{soon.length}</span>
            <span className="text-sm font-medium text-ink-2">{soon.length === 1 ? 'frees up' : 'free up'}</span>
          </span>
        </Stat>

        <Stat
          label="Unavailable"
          foot={
            out
              ? [offline && `${offline} offline`, serviced && `${serviced} being serviced`, attention && `${attention} need${attention === 1 ? 's' : ''} attention`].filter(Boolean).join(', ')
              : 'Every printer is working'
          }
        >
          <span className={`${big} ${out ? 'text-ink' : 'text-ink-3'}`}>{out}</span>
        </Stat>
      </div>

      {stale && latestUpdate && (
        <p role="status" className="flex items-start gap-2 rounded-2xl bg-tint-2 px-4 py-3 text-sm text-ink">
          <WarningIcon size={18} weight="fill" className="mt-px shrink-0 text-ink-2" />
          <span>The printers haven't reported since {clock(latestUpdate, now)}, so this may be out of date.</span>
        </p>
      )}
    </section>
  )
}

/**
 * The signature: what finishes next, set like a calendar day. A "now" line, then the prints
 * grouped by when they finish; each row is the clock time, a bar in the loaded filament's colour,
 * the printer and its time left. Tap a row to open the printer.
 */
export function Schedule({
  views,
  now,
  limit = 6,
  onOpen,
  onShowPrinting,
}: {
  views: PrinterView[]
  now: Date
  limit?: number
  onOpen: (id: string) => void
  onShowPrinting: () => void
}) {
  const upcoming = freeingUp(views)
  const rows = upcoming.slice(0, limit)
  const groupOf = (v: PrinterView) =>
    (v.minutesLeft ?? 0) <= 60 ? 'Within the hour' : v.finishAt && clock(v.finishAt, now).startsWith('tomorrow') ? 'Tomorrow' : 'Later today'
  const groups: { name: string; items: PrinterView[] }[] = []
  for (const v of rows) {
    const name = groupOf(v)
    const g = groups[groups.length - 1]
    if (g && g.name === name) g.items.push(v)
    else groups.push({ name, items: [v] })
  }

  return (
    <Panel
      title="Next to finish"
      action={
        upcoming.length > rows.length ? (
          <button type="button" onClick={onShowPrinting} className="inline-flex items-center gap-1 rounded text-sm font-medium text-ink-2 hover:text-ink">
            See all {upcoming.length}
            <ArrowRightIcon size={13} />
          </button>
        ) : null
      }
    >
      {rows.length === 0 ? (
        <p className="text-sm text-ink-2">Nothing is printing right now.</p>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="flex items-center gap-2 text-xs font-semibold text-ink-2">
            <span className="tabular">Now {clock(now, now)}</span>
            <span aria-hidden="true" className="h-px flex-1 bg-line-strong" />
          </p>
          {groups.map((g) => (
            <div key={g.name} className="flex flex-col gap-0.5">
              <h3 className="px-2 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-ink-3">{g.name}</h3>
              <ol className="flex flex-col">
                {g.items.map((v) => (
                  <li key={v.printer.id}>
                    <button
                      type="button"
                      onClick={() => onOpen(v.printer.id)}
                      className="grid w-full grid-cols-[4.5rem_5px_minmax(0,1fr)_auto] items-center gap-x-3 rounded-2xl px-2 py-2 text-left transition-colors hover:bg-tint-1"
                    >
                      <span className="tabular whitespace-nowrap text-sm font-medium text-ink-2">{v.finishAt ? clock(v.finishAt, now).replace(/^tomorrow /, '') : '–'}</span>
                      <span
                        aria-hidden="true"
                        className="h-9 w-[5px] rounded-full ring-1 ring-inset ring-black/25 dark:ring-white/20"
                        style={{ background: v.printer.filament_color ?? 'var(--idle)' }}
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-ink">{v.printer.label}</span>
                        <span className="block truncate text-xs text-ink-3">
                          {[v.printer.filament_type, v.progress != null ? `${Math.round(v.progress)}% done` : null].filter(Boolean).join(' · ')}
                        </span>
                      </span>
                      <TimeLeft minutes={v.minutesLeft ?? 0} className="whitespace-nowrap text-lg" />
                      <span className="sr-only">, {duration(v.minutesLeft ?? 0)} left</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      )}
    </Panel>
  )
}

/** Filament loaded across the fleet: tap a colour to show the printers that have it. */
export function FilamentPanel({
  colors,
  views,
  color,
  onColor,
}: {
  colors: ColorOption[]
  views: PrinterView[]
  color: string | null
  onColor: (c: string | null) => void
}) {
  if (colors.length === 0) return null
  return (
    <Panel title="Filament loaded">
      <ul className="flex flex-col">
        {colors.map((c) => {
          const open = views.filter((v) => v.phase === 'open' && v.printer.filament_color_name === c.name).length
          const on = color === c.name
          return (
            <li key={c.name}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => onColor(on ? null : c.name)}
                className={`flex w-full items-center gap-3 rounded-2xl px-2 py-2 text-left transition-colors ${on ? 'bg-raise shadow-[0_1px_3px_rgb(15_23_42/0.14)] ring-1 ring-inset ring-hair' : 'hover:bg-tint-1'}`}
              >
                <Swatch hex={c.hex} size={22} />
                <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{c.name}</span>
                <span className="tabular text-xs text-ink-3">
                  {c.count} {c.count === 1 ? 'printer' : 'printers'}
                  {open > 0 && <span className="text-open-ink">, {open} open</span>}
                </span>
                {on && <CheckIcon size={14} weight="bold" className="text-ink" />}
              </button>
            </li>
          )
        })}
      </ul>
    </Panel>
  )
}
