import { useMemo, useState } from 'react'
import { ChartCard, Columns, HBars, Heatmap, LegendKey } from '../../components/charts'
import { Swatch } from '../../components/Swatch'
import { Banner, PageTitle } from '../../components/ui'
import { useAnalytics, type AnalyticsData } from '../../data/staff'
import { FILAMENT_COLORS } from '../../lib/filament'
import { explain } from '../../lib/supabase'

const RANGES = [
  { days: 7, label: '7 days' },
  { days: 30, label: '30 days' },
  { days: 90, label: '90 days' },
]
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const dayLabel = (iso: string) => {
  const d = new Date(`${iso}T12:00:00`)
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
const fixed = (v: number, digits = 1) => v.toFixed(digits)
const pct = (v: number) => `${Math.round(v)}%`
const hours = (v: number) => `${v < 10 ? v.toFixed(1) : Math.round(v)} h`

function sumBy<T>(rows: T[], key: (r: T) => string, value: (r: T) => number) {
  const m = new Map<string, number>()
  for (const r of rows) m.set(key(r), (m.get(key(r)) ?? 0) + value(r))
  return m
}

function derive(a: AnalyticsData) {
  const n = a.days.length
  const minutesUp = a.uptime.reduce((s, r) => s + r.minutes_up, 0)
  const minutesTotal = a.uptime.reduce((s, r) => s + r.minutes_total, 0)
  const uptime = minutesTotal ? (minutesUp / minutesTotal) * 100 : null
  const p95s = a.uptime.map((r) => r.p95_latency_ms).filter((v): v is number => v != null)
  const worstP95 = p95s.length ? Math.max(...p95s) : null

  const fleetByDay = new Map(a.fleet.map((r) => [r.day, r]))
  const uptimeByDay = new Map(a.uptime.map((r) => [r.day, r]))
  const fleetDays = a.days.map((d) => ({ x: d, values: { util: fleetByDay.get(d)?.utilization_percent ?? 0 } }))
  const downtimeDays = a.days
    .filter((d) => uptimeByDay.has(d))
    .map((d) => {
      const r = uptimeByDay.get(d)!
      return { x: d, values: { down: Math.max(0, r.minutes_total - r.minutes_up) } }
    })
  const printingHours = a.fleet.reduce((s, r) => s + r.printing_hours, 0)
  const printerCount = a.fleet[0]?.printer_count ?? 0
  const fleetUtil = printerCount ? (printingHours / (24 * n * printerCount)) * 100 : null

  const jobsByDay = new Map<string, { finished: number; failed: number; canceled: number }>()
  for (const r of a.jobs) {
    const e = jobsByDay.get(r.day) ?? { finished: 0, failed: 0, canceled: 0 }
    e.finished += r.finished
    e.failed += r.failed
    e.canceled += r.canceled
    jobsByDay.set(r.day, e)
  }
  const jobDays = a.days.map((d) => ({ x: d, values: jobsByDay.get(d) ?? { finished: 0, failed: 0, canceled: 0 } }))
  const finished = a.jobs.reduce((s, r) => s + r.finished, 0)
  const failed = a.jobs.reduce((s, r) => s + r.failed, 0)
  const canceled = a.jobs.reduce((s, r) => s + r.canceled, 0)
  const started = a.jobs.reduce((s, r) => s + r.jobs_started, 0)

  // Average busy printers by weekday and hour, over the occurrences of each weekday in the range.
  const occurrences = new Array(8).fill(0)
  for (const d of a.days) occurrences[((new Date(`${d}T12:00:00`).getDay() + 6) % 7) + 1] += 1
  const grid = Array.from({ length: 7 }, () => new Array(24).fill(0))
  for (const r of a.busy) grid[r.weekday - 1][r.hour] += r.busy_printers
  const busy = grid.map((row, i) => row.map((v) => (occurrences[i + 1] ? v / occurrences[i + 1] : 0)))

  const perPrinter = [...sumBy(a.perPrinter, (r) => r.printer_label, (r) => r.printing_hours)]
    .map(([label, h]) => ({ label, value: (h / (24 * n)) * 100, note: `(${hours(h)})` }))
    .sort((x, y) => y.value - x.value)

  const filament = [...sumBy(a.filament, (r) => r.color_name, (r) => r.printing_hours)]
    .map(([name, h]) => ({ name, hours: h, jobs: a.filament.filter((r) => r.color_name === name).reduce((s, r) => s + r.jobs, 0) }))
    .sort((x, y) => y.hours - x.hours)

  const offline = sumBy(a.reliability, (r) => r.printer_label, (r) => r.offline_hours)
  const errors = sumBy(a.reliability, (r) => r.printer_label, (r) => r.errors)
  const filamentProblems = sumBy(a.reliability, (r) => r.printer_label, (r) => r.filament_problems)
  const reliability = [...new Set([...offline.keys(), ...errors.keys(), ...filamentProblems.keys()])]
    .map((label) => ({ label, value: offline.get(label) ?? 0, errors: errors.get(label) ?? 0, filament: filamentProblems.get(label) ?? 0 }))
    .filter((r) => r.value > 0 || r.errors > 0 || r.filament > 0)
    .sort((x, y) => y.value - x.value || y.errors - x.errors)

  return { uptime, worstP95, fleetDays, downtimeDays, fleetUtil, printingHours, jobDays, started, finished, failed, canceled, busy, perPrinter, filament, reliability }
}

/** ", 2 errors, 1 filament problem" after a printer's offline hours. */
function problemNote(errors: number, filament: number): string | undefined {
  const parts = [
    errors ? `${errors} error${errors === 1 ? '' : 's'}` : null,
    filament ? `${filament} filament problem${filament === 1 ? '' : 's'}` : null,
  ].filter(Boolean)
  return parts.length ? `, ${parts.join(', ')}` : undefined
}

export default function AnalyticsPage() {
  const [range, setRange] = useState(30)
  const q = useAnalytics(range)
  const d = useMemo(() => (q.data ? derive(q.data) : null), [q.data])
  const dimmed = q.isFetching && q.isPlaceholderData

  return (
    <>
      {/* One filter row, above everything it scopes. */}
      <PageTitle title="Analytics">
        <div role="radiogroup" aria-label="Date range" className="glass grid grid-cols-3 rounded-full p-1">
          {RANGES.map((r) => (
            <button
              key={r.days}
              type="button"
              role="radio"
              aria-checked={range === r.days}
              onClick={() => setRange(r.days)}
              className={`h-9 rounded-full px-4 text-sm font-medium transition-colors ${
                range === r.days ? 'bg-raise text-ink shadow-[0_1px_3px_rgb(15_23_42/0.14)] ring-1 ring-inset ring-hair' : 'text-ink-2 hover:text-ink'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </PageTitle>

      {q.isError && !q.data && (
        <Banner tone="error" title="Couldn't load analytics">{explain(q.error as { message?: string })}</Banner>
      )}
      {q.isPending && <div className="h-96 glass animate-pulse rounded-[var(--radius-tile)]" aria-hidden="true" />}

      {d && q.data && (
        <div className={`flex flex-col gap-4 transition-opacity ${dimmed ? 'opacity-60' : ''}`}>
          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard
              title="Printer usage"
              subtitle="Percent of the day spent printing, across all printers"
              figure={d.fleetUtil == null ? undefined : { value: pct(d.fleetUtil), caption: `average, ${Math.round(d.printingHours)} printing hours in total` }}
              table={{ columns: ['Day', 'Utilization'], rows: d.fleetDays.map((r) => [dayLabel(r.x), pct(r.values.util)]) }}
            >
              <Columns data={d.fleetDays} series={[{ key: 'util', label: 'Utilization', color: 'var(--series-amber)' }]} xLabel={dayLabel} format={pct} />
            </ChartCard>
            <ChartCard
              title="Relay uptime"
              subtitle="Minutes per day the board was out of date"
              figure={
                d.uptime == null
                  ? { value: 'No data yet' }
                  : {
                      value: `${fixed(d.uptime, d.uptime > 99.9 ? 2 : 1)}% up`,
                      caption: d.worstP95 == null ? undefined : `updates reach the board within ${fixed(d.worstP95 / 1000)} s`,
                    }
              }
              table={{ columns: ['Day', 'Minutes down'], rows: d.downtimeDays.map((r) => [dayLabel(r.x), Math.round(r.values.down)]) }}
            >
              <Columns
                data={d.downtimeDays}
                series={[{ key: 'down', label: 'Minutes down', color: 'var(--ink-3)' }]}
                xLabel={dayLabel}
                format={(v) => `${Math.round(v)} min`}
              />
            </ChartCard>
          </div>

          <ChartCard
            title="Busiest times"
            subtitle="Average printers in use, by day and hour"
            table={{
              columns: ['Day', ...Array.from({ length: 24 }, (_, h) => `${h}:00`)],
              rows: d.busy.map((row, i) => [WEEKDAYS[i], ...row.map((v) => fixed(v))]),
            }}
          >
            <Heatmap cells={d.busy} rowLabels={WEEKDAYS} format={(v) => `${fixed(v)} printing`} />
          </ChartCard>

          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard
              title="Print outcomes"
              subtitle="Prints per day, by result"
              figure={{
                value: `${d.started} prints`,
                caption: `${d.finished} finished, ${d.failed} failed, ${d.canceled} canceled`,
              }}
              legend={
                <>
                  <LegendKey color="var(--series-1)" label="Finished" />
                  <LegendKey color="var(--series-fail)" label="Failed" />
                  <LegendKey color="var(--series-cancel)" label="Canceled" />
                </>
              }
              table={{
                columns: ['Day', 'Finished', 'Failed', 'Canceled'],
                rows: d.jobDays.map((r) => [dayLabel(r.x), r.values.finished, r.values.failed, r.values.canceled]),
              }}
            >
              <Columns
                data={d.jobDays}
                series={[
                  { key: 'finished', label: 'Finished', color: 'var(--series-1)' },
                  { key: 'failed', label: 'Failed', color: 'var(--series-fail)' },
                  { key: 'canceled', label: 'Canceled', color: 'var(--series-cancel)' },
                ]}
                xLabel={dayLabel}
                format={(v) => String(Math.round(v))}
              />
            </ChartCard>
            <ChartCard
              title="Filament colors"
              subtitle="Hours spent printing with each color"
              table={{ columns: ['Color', 'Printing hours', 'Prints'], rows: d.filament.map((f) => [f.name, fixed(f.hours), f.jobs]) }}
            >
              {d.filament.length ? (
                <HBars
                  rows={d.filament.map((f) => ({ label: f.name, value: f.hours, note: `(${f.jobs} prints)`, swatch: <Swatch hex={FILAMENT_COLORS[f.name] ?? null} /> }))}
                  format={hours}
                />
              ) : (
                <p className="text-sm text-ink-3">No prints in this range yet.</p>
              )}
            </ChartCard>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <ChartCard
              title="Busiest printers"
              subtitle="Share of the time each printer spent printing"
              table={{ columns: ['Printer', 'Utilization', 'Printing hours'], rows: d.perPrinter.map((p) => [p.label, pct(p.value), p.note.slice(1, -1)]) }}
            >
              {d.perPrinter.length ? <HBars rows={d.perPrinter} format={pct} max={Math.max(25, ...d.perPrinter.map((p) => p.value))} limit={8} /> : <p className="text-sm text-ink-3">No printing in this range yet.</p>}
            </ChartCard>
            <ChartCard
              title="Printer problems"
              subtitle="Hours each printer was offline, its errors, and filament that ran out or jammed"
              table={{ columns: ['Printer', 'Hours offline', 'Printer errors', 'Filament problems'], rows: d.reliability.map((r) => [r.label, fixed(r.value), r.errors, r.filament]) }}
            >
              {d.reliability.length ? (
                <HBars
                  rows={d.reliability.map((r) => ({ label: r.label, value: r.value, note: problemNote(r.errors, r.filament) }))}
                  format={hours}
                  color="var(--ink-3)"
                  limit={8}
                />
              ) : (
                <p className="text-sm text-ink-2">No downtime or errors in this range.</p>
              )}
            </ChartCard>
          </div>
        </div>
      )}
    </>
  )
}
