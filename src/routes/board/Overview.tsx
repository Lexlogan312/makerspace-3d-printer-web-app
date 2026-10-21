import { WarningIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { Progress, TimeLeft } from '../../components/Status'
import { clock, duration } from '../../lib/format'
import { STALE_AFTER_MS, type FleetSummary, type PrinterView } from '../../lib/printers'

type Group = 'open' | 'busy' | 'alert' | 'idle'

const GROUP: Record<Group, { label: (n: number) => string; bar: string; dot: string }> = {
  open: { label: () => 'open', bar: 'bg-open', dot: 'bg-open' },
  busy: { label: () => 'printing', bar: 'bg-busy', dot: 'bg-busy' },
  alert: { label: (n) => (n === 1 ? 'needs attention' : 'need attention'), bar: 'bg-alert', dot: 'bg-alert' },
  idle: { label: () => 'unavailable', bar: 'bg-idle/60', dot: 'bg-idle' },
}

function groupOf(v: PrinterView): Group {
  if (v.phase === 'open') return 'open'
  if (v.phase === 'printing' || v.phase === 'preparing' || v.phase === 'paused') return 'busy'
  if (v.phase === 'error') return 'alert'
  return 'idle'
}

/** "3 free up by 10:14 PM" (within the hour), or when the first one does. */
function freeingSummary(upcoming: PrinterView[], now: Date): ReactNode {
  const hour = new Date(now.getTime() + 60 * 60_000)
  const soon = upcoming.filter((v) => (v.minutesLeft ?? 0) <= 60).length
  if (soon > 0) {
    return (
      <>
        <span className="tabular font-semibold text-ink">{soon}</span> free up by{' '}
        <span className="tabular font-semibold text-ink">{clock(hour, now)}</span>
      </>
    )
  }
  const first = upcoming[0]
  return first.finishAt ? (
    <>
      first at <span className="tabular font-semibold text-ink">{clock(first.finishAt, now)}</span>
    </>
  ) : null
}

/** The prints that free a printer up, soonest first (paused ones don't count down). */
function freeingUp(views: PrinterView[]) {
  return views
    .filter((v) => (v.phase === 'printing' || v.phase === 'preparing') && v.minutesLeft != null)
    .sort((a, b) => (a.minutesLeft ?? 0) - (b.minutesLeft ?? 0))
}

/**
 * The board's overview: how many printers are open, the whole fleet as one bar, and, as its
 * signature, a timeline of the next few hours with each printing printer placed where it finishes.
 */
export function Overview({
  summary,
  views,
  now,
  status,
  staffLink,
  onOpen,
}: {
  summary: FleetSummary
  views: PrinterView[]
  now: Date
  /** The live/updated badge. */
  status?: ReactNode
  /** Shown to signed-in staff: a way back to the staff area. */
  staffLink?: ReactNode
  onOpen: (id: string) => void
}) {
  const { total, available, latestUpdate } = summary
  const stale = latestUpdate != null && now.getTime() - latestUpdate.getTime() > STALE_AFTER_MS
  const counts: Record<Group, number> = { open: 0, busy: 0, alert: 0, idle: 0 }
  for (const v of views) counts[groupOf(v)]++
  const groups = (Object.keys(GROUP) as Group[]).filter((g) => counts[g] > 0)
  const upcoming = freeingUp(views)
  const openNow = views.filter((v) => v.phase === 'open')

  return (
    <section aria-label="Printer availability" className="glass glass-strong rounded-[28px] p-4 sm:p-7">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10">
        {/* Availability */}
        <div className="flex flex-col gap-5">
          <div className="flex items-start justify-between gap-3">
            <h1 className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1" aria-live="polite">
              <span className={`tabular text-[3.5rem] font-semibold leading-[0.9] tracking-[-0.05em] sm:text-[4.5rem] ${available ? 'text-open-ink' : 'text-ink'}`}>
                {available}
              </span>
              <span className="text-lg font-medium leading-tight tracking-[-0.01em] text-ink-2 sm:text-xl">
                of {total} printers open
              </span>
            </h1>
            <div className="flex shrink-0 flex-col items-end gap-2 pt-1">
              {status}
              {staffLink}
            </div>
          </div>

          {/* The whole fleet as one bar, in board order of state. The counts below say it in words. */}
          <div className="flex flex-col gap-3">
            <div aria-hidden="true" className="flex h-2.5 gap-1 overflow-hidden rounded-full">
              {groups.map((g) => (
                <span key={g} className={`h-full rounded-full ${GROUP[g].bar}`} style={{ flexGrow: counts[g], flexBasis: 0 }} />
              ))}
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-ink-2">
              {groups.map((g) => (
                <li key={g} className="flex items-center gap-1.5">
                  <span aria-hidden="true" className={`size-2 rounded-full ${GROUP[g].dot}`} />
                  <span className="tabular font-semibold text-ink">{counts[g]}</span> {GROUP[g].label(counts[g])}
                </li>
              ))}
            </ul>
          </div>

          {/* Open now, by name, where there's room (phones see the open cards right below). */}
          {openNow.length > 0 && (
            <div className="hidden flex-col gap-2.5 border-t border-hair pt-5 lg:flex">
              <h2 className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">Open now</h2>
              <ul className="flex flex-wrap gap-x-1 gap-y-1 text-sm">
                {openNow.slice(0, 12).map((v, i) => (
                  <li key={v.printer.id} className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onOpen(v.printer.id)}
                      className="rounded font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
                    >
                      {v.printer.label}
                    </button>
                    {i < Math.min(openNow.length, 12) - 1 && <span aria-hidden="true" className="text-ink-3">·</span>}
                  </li>
                ))}
                {openNow.length > 12 && <li className="text-ink-3">and {openNow.length - 12} more</li>}
              </ul>
            </div>
          )}

          {stale && latestUpdate && (
            <p role="status" className="flex items-start gap-2 rounded-[14px] bg-[color-mix(in_oklab,var(--busy)_12%,transparent)] px-3.5 py-3 text-sm text-ink">
              <WarningIcon size={18} weight="fill" className="mt-px shrink-0 text-busy-ink" />
              <span>The printers haven't reported since {clock(latestUpdate, now)}, so this may be out of date.</span>
            </p>
          )}
        </div>

        {/* Freeing up */}
        <div className="flex flex-col gap-4 border-t border-hair pt-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">
              {available ? 'Next to finish' : 'Next to free up'}
            </h2>
            {upcoming.length > 0 && <span className="text-sm text-ink-2">{freeingSummary(upcoming, now)}</span>}
          </div>

          {upcoming.length === 0 ? (
            <p className="text-sm text-ink-2">Nothing is printing right now.</p>
          ) : (
            <>
              <Timeline views={upcoming} now={now} />
              <ul className="flex flex-col gap-1">
                {upcoming.slice(0, 3).map((v, i) => (
                  <li key={v.printer.id} className={i === 2 ? 'hidden sm:block' : ''}>
                    <button
                      type="button"
                      onClick={() => onOpen(v.printer.id)}
                      className="grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 rounded-[14px] px-2.5 py-2 text-left transition-colors hover:bg-tint-1"
                    >
                      <span className="truncate text-sm font-semibold text-ink">{v.printer.label}</span>
                      <span className="row-span-2 flex flex-col items-end gap-0.5">
                        <TimeLeft minutes={v.minutesLeft ?? 0} className="text-[1.375rem]" />
                        {v.finishAt && <span className="tabular text-xs text-ink-3">{clock(v.finishAt, now)}</span>}
                      </span>
                      <Progress value={v.progress} tone="busy" />
                      <span className="sr-only">
                        , {duration(v.minutesLeft ?? 0)} left{v.finishAt ? `, done around ${clock(v.finishAt, now)}` : ''}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

/**
 * The next few hours as a line, the first hour shaded, with a marker where each printing printer
 * finishes; markers that would touch merge into one with a count. It's a picture for sighted
 * readers: the rows below are the way to open a printer, and say the same in words.
 */
function Timeline({ views, now }: { views: PrinterView[]; now: Date }) {
  const inSix = views.filter((v) => (v.minutesLeft ?? 0) <= 360)
  const last = inSix.length ? Math.max(...inSix.map((v) => v.minutesLeft ?? 0)) : 60
  const horizon = Math.max(60, Math.min(360, Math.ceil(last / 60) * 60))
  const later = views.filter((v) => (v.minutesLeft ?? 0) > horizon).length
  const step = horizon <= 120 ? 30 : 60
  // Ticks sit on real clock times (10 PM, 11 PM, or every half hour on a short line), placed by how
  // many minutes from now they are, so a label always means what it says.
  const stepMs = step * 60_000
  const firstTick = Math.ceil(now.getTime() / stepMs) * stepMs
  const ticks: { at: Date; x: number }[] = []
  for (let t = firstTick; t <= now.getTime() + horizon * 60_000; t += stepMs) {
    const x = ((t - now.getTime()) / 60_000 / horizon) * 100
    if (x >= 9) ticks.push({ at: new Date(t), x }) // leave room for "Now"
  }

  // Group finishes that would sit on top of each other (within 7% of the line) into one marker.
  const groups: { x: number; n: number }[] = []
  for (const v of views) {
    const m = v.minutesLeft ?? 0
    if (m > horizon) continue
    const x = Math.max(3, (m / horizon) * 100) // keep clear of the "now" dot
    const g = groups[groups.length - 1]
    if (g && x - g.x < 7) {
      g.x = (g.x * g.n + x) / (g.n + 1)
      g.n++
    } else groups.push({ x, n: 1 })
  }


  return (
    <div aria-hidden="true" className="relative select-none pb-6 pt-3">
      <div className="relative h-5">
        {/* the next hour */}
        <span
          className="absolute inset-y-0 left-0 rounded-l-full bg-[color-mix(in_oklab,var(--busy)_9%,transparent)]"
          style={{ width: `${(60 / horizon) * 100}%` }}
        />
        <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-tint-2" />
        <span className="absolute left-0 top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-open ring-4 ring-[color-mix(in_oklab,var(--open)_22%,transparent)]" />
        {groups.map((g, i) => (
          <span
            key={i}
            className={`tabular absolute top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-busy font-semibold text-white shadow-[0_0_0_2px_var(--panel-solid)] ${
              g.n > 1 ? 'size-[1.125rem] text-[0.625rem]' : 'size-2.5'
            }`}
            style={{ left: `max(${g.n > 1 ? 28 : 22}px, ${g.x}%)` }}
          >
            {g.n > 1 ? g.n : null}
          </span>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-4 text-[0.6875rem] text-ink-3">
        <span className="absolute left-0">Now</span>
        {ticks.map((t) => (
          <span
            key={t.at.getTime()}
            className={`tabular absolute whitespace-nowrap ${t.x > 94 ? '-translate-x-full' : '-translate-x-1/2'}`}
            style={{ left: `${t.x}%` }}
          >
            {t.at.toLocaleTimeString([], { hour: 'numeric', minute: t.at.getMinutes() ? '2-digit' : undefined })}
          </span>
        ))}
      </div>
      {later > 0 && <span className="absolute right-0 top-0 -translate-y-1/2 text-[0.6875rem] text-ink-3">+{later} later</span>}
    </div>
  )
}
