import { ArrowClockwiseIcon, ArrowRightIcon, LockSimpleIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import { LayoutGroup } from 'motion/react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { PrinterTile, TileSkeleton } from '../../components/PrinterTile'
import { DataModeToggle } from '../../components/DataModeToggle'
import { ThemeButton } from '../../components/SiteHeader'
import { useIsAdmin, useSession } from '../../data/auth'
import { useStaffExtras } from '../../data/staffExtras'
import { useFleet, useNow, type LiveState } from '../../data/fleet'
import { env, SHOW_DEMO_NOTICE } from '../../lib/env'
import { ago } from '../../lib/format'
import {
  describe,
  filterViews,
  isAvailable,
  isBusy,
  loadedColors,
  sortViews,
  summarize,
  type SortMode,
  type StatusFilter,
} from '../../lib/printers'
import { Overview } from './Overview'
import { Filters } from './Filters'
import { PrinterSheet } from './PrinterSheet'

const LIVE_TEXT: Record<LiveState, string> = {
  connecting: 'Connecting',
  live: 'Live',
  reconnecting: 'Reconnecting',
  demo: 'Demo',
}

function LiveBadge({ live, updated, now }: { live: LiveState; updated: Date | null; now: Date }) {
  const dot = live === 'live' ? 'bg-open live-pulse' : 'bg-idle'
  return (
    <span className="flex shrink-0 items-center gap-2 text-xs" role="status">
      <span className={`size-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
      {/* Phones stack state over age so the site name keeps its width. */}
      <span className="flex flex-col leading-tight font-medium text-ink sm:block">
        {LIVE_TEXT[live]}
        {updated && (
          <span className="font-normal text-ink-2">
            <span className="sm:hidden">{ago(updated, now)}</span>
            <span className="hidden sm:inline">, updated {ago(updated, now)}</span>
          </span>
        )}
      </span>
    </span>
  )
}

function readPref<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = localStorage.getItem(key) as T | null
    return v && allowed.includes(v) ? v : fallback
  } catch {
    return fallback
  }
}

export default function BoardPage() {
  const { data, error, isPending, refetch, isFetching, live } = useFleet()
  const now = useNow(15_000)
  const [params, setParams] = useSearchParams()
  const [status, setStatus] = useState<StatusFilter>('all')
  const [chosenColor, setColor] = useState<string | null>(null)
  const [sort, setSort] = useState<SortMode>(() => readPref('sort', ['available', 'name'] as const, 'available'))
  const [photos, setPhotos] = useState(() => readPref('photos', ['on', 'off'] as const, 'off') === 'on')

  useEffect(() => {
    try {
      localStorage.setItem('sort', sort)
      localStorage.setItem('photos', photos ? 'on' : 'off')
    } catch {
      /* not remembered */
    }
  }, [sort, photos])

  // Signed-in staff see the same board, plus file names and connection problems.
  const { userId } = useSession()
  const admin = useIsAdmin(userId).data === true && live !== 'demo'
  const extras = useStaffExtras(admin).data

  const views = useMemo(() => (data ?? []).map((p) => describe(p, now)), [data, now])
  const summary = useMemo(() => summarize(views), [views])
  const colors = useMemo(() => loadedColors(views), [views])
  // A filament colour that's no longer loaded anywhere drops out of the filter.
  const color = chosenColor && colors.some((c) => c.name === chosenColor) ? chosenColor : null
  const shown = useMemo(() => sortViews(filterViews(views, status, color), sort), [views, status, color, sort])
  const fleetOrder = useMemo(() => sortViews(views, 'available'), [views])
  const counts = { all: views.length, available: views.filter(isAvailable).length, busy: views.filter(isBusy).length }

  const selectedId = params.get('printer')
  const selected = views.find((v) => v.printer.id === selectedId) ?? null
  const openPrinter = useCallback(
    (id: string) =>
      setParams(
        (p) => {
          p.set('printer', id)
          return p
        },
        { preventScrollReset: true },
      ),
    [setParams],
  )
  const closePrinter = () =>
    setParams(
      (p) => {
        p.delete('printer')
        return p
      },
      { preventScrollReset: true, replace: true },
    )

  const demo = live === 'demo'

  const ready = !(error && !data) && !isPending && views.length > 0

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <div className="mx-auto w-full max-w-[1400px] px-3 pt-[max(0.75rem,env(safe-area-inset-top))] print:hidden sm:px-6 sm:pt-6">
        {demo && SHOW_DEMO_NOTICE && (
          <p className="mb-3 rounded-[14px] border border-dashed border-line-strong px-3.5 py-2.5 text-sm text-ink-2">
            <strong className="font-semibold text-ink">Demo data.</strong> These aren't the printers' real states.
            {env.configured && (
              <>
                {' '}
                <a href="/" className="font-medium text-ink underline">
                  Show live printers
                </a>
              </>
            )}
          </p>
        )}
        {ready ? (
          <Overview
            summary={summary}
            views={fleetOrder}
            now={now}
            onOpen={openPrinter}
            status={<LiveBadge live={live} updated={summary.latestUpdate} now={now} />}
            staffLink={
              admin ? (
                <Link to="/staff" className="inline-flex h-8 items-center gap-1.5 rounded-full bg-tint-1 px-3 text-xs font-semibold text-ink ring-1 ring-inset ring-hair hover:bg-tint-2">
                  <ShieldCheckIcon size={14} weight="fill" className="text-open-ink" />
                  Staff view
                  <ArrowRightIcon size={12} />
                </Link>
              ) : null
            }
          />
        ) : isPending ? (
          <div className="glass glass-strong flex flex-col gap-5 rounded-[28px] p-4 sm:p-7" aria-hidden="true">
            <div className="h-14 w-2/3 animate-pulse rounded-2xl bg-tint-2 sm:h-16 sm:w-1/3" />
            <div className="h-2.5 w-full rounded-full bg-tint-1" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-tint-1" />
          </div>
        ) : null}
      </div>

      <main className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-3 px-3 pb-10 pt-3 sm:gap-5 sm:px-6 sm:pt-4">
        {error && !data ? (
          <section className="mt-2 flex flex-col items-start gap-3 glass rounded-[var(--radius-tile)] p-6">
            <h1 className="text-xl font-semibold">Can't load the printers right now</h1>
            <p className="max-w-[60ch] text-ink-2">
              The status service didn't answer. This usually clears up on its own; the page keeps trying.
            </p>
            <button
              type="button"
              onClick={() => void refetch()}
              className="flex h-10 items-center gap-2 rounded-full bg-select px-4 text-sm font-medium text-select-ink active:scale-[0.98]"
            >
              <ArrowClockwiseIcon size={16} className={isFetching ? 'animate-spin' : ''} />
              Try again
            </button>
          </section>
        ) : isPending ? (
          <>
            <span className="sr-only" role="status">
              Loading printers
            </span>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <TileSkeleton key={i} />
              ))}
            </ul>
          </>
        ) : views.length === 0 ? (
          <section className="glass mt-2 rounded-[var(--radius-tile)] p-6">
            <h1 className="text-xl font-semibold">No printers yet</h1>
            <p className="mt-2 max-w-[60ch] text-ink-2">
              Printers appear here once staff add them. If you work in the makerspace, add them from the staff area.
            </p>
          </section>
        ) : (
          <>
            <Filters
              status={status}
              onStatus={setStatus}
              counts={counts}
              colors={colors}
              color={color}
              onColor={setColor}
              sort={sort}
              onSort={setSort}
              photos={photos}
              onPhotos={setPhotos}
            />

            {shown.length === 0 ? (
              <div className="glass flex flex-col items-start gap-3 rounded-[var(--radius-tile)] p-6">
                <p className="text-ink">
                  {status === 'available' && !color
                    ? 'Every printer is busy right now.'
                    : `No printers match${color ? ` ${color}` : ''}${status === 'available' ? ' and open' : status === 'busy' ? ' and printing' : ''}.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('all')
                    setColor(null)
                  }}
                  className="glass h-10 rounded-full px-4 text-sm font-medium hover:bg-raise"
                >
                  Show all printers
                </button>
              </div>
            ) : (
              <LayoutGroup>
                <ul aria-label="Printers" className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
                  {shown.map((v) => (
                    <PrinterTile key={v.printer.id} view={v} now={now} showPhoto={photos} staff={extras?.get(v.printer.id)} onOpen={openPrinter} />
                  ))}
                </ul>
              </LayoutGroup>
            )}
          </>
        )}
      </main>

      <footer className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-4 pb-8 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>Makerspace Printers, Ohio Northern University. Status comes straight from the printers.</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:-mr-3">
          <DataModeToggle />
          <ThemeButton tone="ground" label />
          <Link to="/staff" className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-ink-2 hover:bg-tint-1 hover:text-ink">
            {admin ? <ShieldCheckIcon size={14} /> : <LockSimpleIcon size={14} />}
            {admin ? 'Staff area' : 'Staff sign in'}
          </Link>
        </div>
      </footer>

      <PrinterSheet view={selected} now={now} staff={selected ? extras?.get(selected.printer.id) : undefined} onClose={closePrinter} />
    </div>
  )
}
