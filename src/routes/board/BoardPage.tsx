import { ArrowClockwiseIcon, UserCircleIcon } from '@phosphor-icons/react'
import { LayoutGroup } from 'motion/react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { PrinterTile, TileSkeleton } from '../../components/PrinterTile'
import { DataModeToggle } from '../../components/DataModeToggle'
import { AppWindow, Panel, TopBar } from '../../components/AppWindow'
import { cameFromDemoStaff, SignOutButton, StaffNav } from '../../components/StaffNav'
import { ThemeButton } from '../../components/SiteHeader'
import { useIsAdmin, useSession } from '../../data/auth'
import { useStaffExtras } from '../../data/staffExtras'
import { useStaffLive } from '../../data/staffLive'
import { useFleet, useNow } from '../../data/fleet'
import { env, SHOW_DEMO_NOTICE } from '../../lib/env'
import {
  describe,
  filterViews,
  groupViews,
  isAvailable,
  isBusy,
  loadedColors,
  searchViews,
  sortViews,
  summarize,
  type StatusFilter,
} from '../../lib/printers'
import { FilamentPanel, Schedule, Summary } from './Dashboard'
import { Filters } from './Filters'
import { PrinterSheet } from './PrinterSheet'
import { usePhotosPresence } from '../../lib/snapshots'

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
  const [query, setQuery] = useState('')
  const [photos, setPhotos] = useState(() => readPref('photos', ['on', 'off'] as const, 'off') === 'on')

  useEffect(() => {
    try {
      localStorage.setItem('photos', photos ? 'on' : 'off')
    } catch {
      /* not remembered */
    }
  }, [photos])

  // While Photos is on (and the tab is visible), the relay photographs printing printers every minute.
  usePhotosPresence(photos)

  // Signed-in staff see the same board, plus file names and connection problems.
  const { userId } = useSession()
  const isAdmin = useIsAdmin(userId).data === true
  // The staff tabs follow staff onto the board; the extras need the live database.
  const staffNav = isAdmin && (live !== 'demo' || cameFromDemoStaff())
  const admin = isAdmin && live !== 'demo'
  const extras = useStaffExtras(admin).data
  useStaffLive(admin)

  const views = useMemo(() => (data ?? []).map((p) => describe(p, now)), [data, now])
  const summary = useMemo(() => summarize(views), [views])
  const colors = useMemo(() => loadedColors(views), [views])
  // A filament colour that's no longer loaded anywhere drops out of the filter.
  const color = chosenColor && colors.some((c) => c.name === chosenColor) ? chosenColor : null
  const shown = useMemo(() => searchViews(filterViews(views, status, color), query), [views, status, color, query])
  const groups = useMemo(() => groupViews(shown), [shown])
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


  const showsSummary = !(error && !data) && !isPending && views.length > 0
  // The theme and sign-in (or sign-out for staff), tucked into the summary card's corner. Staff on
  // wide screens have them in the top bar instead.
  const corner = staffNav ? (
    <>
      <ThemeButton tone="ground" />
      <SignOutButton />
    </>
  ) : (
    <>
      <ThemeButton tone="ground" />
      <Link
        to="/staff"
        aria-label="Staff sign in"
        title="Staff sign in"
        className="grid size-10 place-items-center rounded-full text-ink-2 hover:bg-tint-1 hover:text-ink"
      >
        <UserCircleIcon size={20} />
      </Link>
    </>
  )

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <AppWindow>
        {/* No summary cards to hold the controls (loading, an error, no printers): give them a row. */}
        {!staffNav && !showsSummary && <div className="-my-1 flex justify-end">{corner}</div>}
        {staffNav && (
          <TopBar
            nav={<StaffNav />}
            rightOnPhones={!showsSummary}
            right={
              <>
                <ThemeButton tone="ground" />
                <SignOutButton />
              </>
            }
          />
        )}

        {demo && SHOW_DEMO_NOTICE && (
          <p className="rounded-2xl border border-dashed border-line-strong px-4 py-2.5 text-sm text-ink-2">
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
          <Panel>
            <div className="flex flex-col items-start gap-3">
              <h1 className="text-xl font-semibold">Can't load the printers right now</h1>
              <p className="max-w-[60ch] text-ink-2">The status service didn't answer. This usually clears up on its own; the page keeps trying.</p>
              <button
                type="button"
                onClick={() => void refetch()}
                className="flex h-10 items-center gap-2 rounded-full bg-select px-4 text-sm font-medium text-select-ink active:scale-[0.98]"
              >
                <ArrowClockwiseIcon size={16} className={isFetching ? 'animate-spin' : ''} />
                Try again
              </button>
            </div>
          </Panel>
        ) : isPending ? (
          <>
            <span className="sr-only" role="status">
              Loading printers
            </span>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4" aria-hidden="true">
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="glass h-[8.5rem] animate-pulse rounded-[22px]" />
              ))}
            </div>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4" aria-hidden="true">
              {Array.from({ length: 8 }, (_, i) => (
                <TileSkeleton key={i} />
              ))}
            </ul>
          </>
        ) : views.length === 0 ? (
          <Panel>
            <h1 className="text-xl font-semibold">No printers yet</h1>
            <p className="max-w-[60ch] text-ink-2">Printers appear here once staff add them. If you work in the makerspace, add them from the staff area.</p>
          </Panel>
        ) : (
          <>
            <Summary summary={summary} views={fleetOrder} now={now} onOpen={openPrinter} corner={corner} cornerWide={!staffNav} />

            <div className="grid items-start gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_21rem]">
              <Panel className="p-2.5! sm:p-4!" as="div">
                <h2 className="sr-only">Printers</h2>
                <Filters
                  status={status}
                  onStatus={setStatus}
                  counts={counts}
                  colors={colors}
                  color={color}
                  onColor={setColor}
                  photos={photos}
                  onPhotos={setPhotos}
                  query={query}
                  onQuery={setQuery}
                />

                {shown.length === 0 ? (
                  <div className="flex flex-col items-start gap-3 rounded-2xl bg-tint-1 p-5">
                    <p className="text-ink">
                      {query
                        ? `No printer called "${query.trim()}"${color || status !== 'all' ? ' with these filters' : ''}.`
                        : status === 'available' && !color
                          ? 'Every printer is busy right now.'
                          : `No printers match${color ? ` ${color}` : ''}${status === 'available' ? ' and open' : status === 'busy' ? ' and printing' : ''}.`}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('all')
                        setColor(null)
                        setQuery('')
                      }}
                      className="glass h-10 rounded-full px-4 text-sm font-medium hover:bg-raise"
                    >
                      Show all printers
                    </button>
                  </div>
                ) : (
                  <LayoutGroup>
                    <div className="flex flex-col gap-4 sm:gap-5">
                      {groups.map((g) => (
                        <section key={g.id} aria-labelledby={`group-${g.id}`} className="flex flex-col gap-2.5">
                          <h3 id={`group-${g.id}`} className={`px-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-ink-3 ${groups.length === 1 ? 'sr-only' : ''}`}>
                            {g.label} <span className="tabular font-medium normal-case tracking-normal">· {g.views.length}</span>
                          </h3>
                          <ul aria-label={`${g.label} printers`} className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 xl:grid-cols-4">
                            {g.views.map((v) => (
                              <PrinterTile key={v.printer.id} view={v} now={now} showPhoto={photos} staffView={admin} staff={extras?.get(v.printer.id)} onOpen={openPrinter} />
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  </LayoutGroup>
                )}
              </Panel>

              <div className="hidden lg:sticky lg:top-6 lg:block">
                <div className="hidden lg:flex lg:flex-col lg:gap-5">
                  <Schedule views={views} now={now} onOpen={openPrinter} onShowPrinting={() => setStatus('busy')} />
                  <FilamentPanel colors={colors} views={views} color={color} onColor={setColor} />
                </div>
              </div>
            </div>
          </>
        )}

        <footer className="flex flex-col gap-2 px-2 pb-1 text-sm text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>Status comes straight from the printers and updates within a few seconds.</p>
          <DataModeToggle />
        </footer>
      </AppWindow>

      <PrinterSheet view={selected} now={now} staff={selected ? extras?.get(selected.printer.id) : undefined} onClose={closePrinter} />
    </div>
  )
}
