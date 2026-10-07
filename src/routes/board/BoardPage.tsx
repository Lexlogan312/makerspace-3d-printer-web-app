import { ArrowClockwiseIcon, LockSimpleIcon } from '@phosphor-icons/react'
import { LayoutGroup } from 'motion/react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { PrinterTile, TileSkeleton } from '../../components/PrinterTile'
import { SiteHeader, ThemeButton } from '../../components/SiteHeader'
import { useFleet, useNow, type LiveState } from '../../data/fleet'
import { env } from '../../lib/env'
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
import { ConsoleBand } from './ConsoleBand'
import { Filters } from './Filters'
import { PrinterSheet } from './PrinterSheet'

const LIVE_TEXT: Record<LiveState, string> = {
  connecting: 'Connecting',
  live: 'Live',
  reconnecting: 'Reconnecting',
  demo: 'Demo',
}

function LiveBadge({ live, updated, now }: { live: LiveState; updated: Date | null; now: Date }) {
  const dot = live === 'live' ? 'bg-open live-pulse' : live === 'demo' ? 'bg-busy' : 'bg-idle'
  return (
    <span className="mr-1 flex items-center gap-2 rounded-full px-1 text-xs text-ink-2 sm:px-2" role="status">
      <span className={`size-2 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
      {/* Phones stack state over age so the site name keeps its width. */}
      <span className="flex flex-col leading-tight sm:block">
        {LIVE_TEXT[live]}
        {updated && (
          <span className="text-ink-3">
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

  useEffect(() => {
    try {
      localStorage.setItem('sort', sort)
    } catch {
      /* not remembered */
    }
  }, [sort])

  const views = useMemo(() => (data ?? []).map((p) => describe(p, now)), [data, now])
  const summary = useMemo(() => summarize(views), [views])
  const colors = useMemo(() => loadedColors(views), [views])
  // A filament colour that's no longer loaded anywhere drops out of the filter.
  const color = chosenColor && colors.some((c) => c.name === chosenColor) ? chosenColor : null
  const shown = useMemo(() => sortViews(filterViews(views, status, color), sort), [views, status, color, sort])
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

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader
        right={
          <>
            <LiveBadge live={live} updated={summary.latestUpdate} now={now} />
            <ThemeButton />
          </>
        }
      />

      <main className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-4 px-4 pb-10 sm:gap-5 sm:px-6">
        {demo && (
          <p className="rounded-xl border border-dashed border-busy/60 px-4 py-2.5 text-sm text-ink-2">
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

        {error && !data ? (
          <section className="flex flex-col items-start gap-3 rounded-[var(--radius-tile)] border border-line bg-panel p-6 shadow-tile">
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
            <div className="h-[118px] rounded-[var(--radius-tile)] bg-console/90" aria-hidden="true" />
            <span className="sr-only" role="status">
              Loading printers
            </span>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <TileSkeleton key={i} />
              ))}
            </ul>
          </>
        ) : views.length === 0 ? (
          <section className="rounded-[var(--radius-tile)] border border-line bg-panel p-6 shadow-tile">
            <h1 className="text-xl font-semibold">No printers yet</h1>
            <p className="mt-2 max-w-[60ch] text-ink-2">
              Printers appear here once staff add them. If you work in the makerspace, add them from the staff area.
            </p>
          </section>
        ) : (
          <>
            <ConsoleBand summary={summary} now={now} />
            <Filters
              status={status}
              onStatus={setStatus}
              counts={counts}
              colors={colors}
              color={color}
              onColor={setColor}
              sort={sort}
              onSort={setSort}
            />

            {shown.length === 0 ? (
              <div className="flex flex-col items-start gap-3 rounded-[var(--radius-tile)] border border-dashed border-line-strong p-6">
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
                  className="h-9 rounded-full bg-panel px-4 text-sm font-medium ring-1 ring-line hover:text-ink"
                >
                  Show all printers
                </button>
              </div>
            ) : (
              <LayoutGroup>
                <ul aria-label="Printers" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5">
                  {shown.map((v) => (
                    <PrinterTile key={v.printer.id} view={v} now={now} onOpen={openPrinter} />
                  ))}
                </ul>
              </LayoutGroup>
            )}
          </>
        )}
      </main>

      <footer className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-4 pb-8 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>Status comes straight from the printers and updates within a few seconds.</p>
        <Link to="/staff" className="inline-flex items-center gap-1.5 rounded text-ink-2 hover:text-ink">
          <LockSimpleIcon size={14} />
          Staff sign in
        </Link>
      </footer>

      <PrinterSheet view={selected} now={now} onClose={closePrinter} />
    </div>
  )
}
