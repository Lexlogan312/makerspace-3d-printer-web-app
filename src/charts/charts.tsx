import { TableIcon, ChartBarIcon } from '@phosphor-icons/react'
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/*
  Small chart kit for the staff analytics. Follows the dataviz method: thin marks (bars at most
  24px, 4px rounded data end, square at the baseline), 2px surface gaps between stacked
  segments, hairline solid grid, text in text tokens (never the series colour), a tooltip on
  hover AND keyboard focus, and a table view for every chart.
*/

export function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
    ro.observe(el)
    setWidth(Math.floor(el.getBoundingClientRect().width))
    return () => ro.disconnect()
  }, [])
  return [ref, width] as const
}

/** "Nice" tick values from 0 to at least `max`. */
export function niceTicks(max: number, count = 4): number[] {
  if (max <= 0) return [0, 1]
  const raw = max / count
  const mag = 10 ** Math.floor(Math.log10(raw))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw
  const top = Math.ceil(max / step) * step
  const out: number[] = []
  for (let v = 0; v <= top + step / 2; v += step) out.push(Math.round(v * 1000) / 1000)
  return out
}

/** A bar path with a 4px rounded data end and a square baseline. */
function barPath(x: number, y: number, w: number, h: number, r = 4) {
  if (h <= 0) return ''
  const rr = Math.min(r, w / 2, h)
  return `M${x},${y + h} V${y + rr} Q${x},${y} ${x + rr},${y} H${x + w - rr} Q${x + w},${y} ${x + w},${y + rr} V${y + h} Z`
}

export interface ChartCardProps {
  title: string
  subtitle?: string
  /** The one number this chart summarizes, shown in its header. */
  figure?: { value: string; caption?: string }
  legend?: ReactNode
  table: { columns: string[]; rows: (string | number)[][] }
  children: ReactNode
  className?: string
  dimmed?: boolean
}

/** A chart with its title, legend and a chart/table switch. */
export function ChartCard({ title, subtitle, figure, legend, table, children, className = '', dimmed = false }: ChartCardProps) {
  const [asTable, setAsTable] = useState(false)
  return (
    <section className={`flex min-w-0 flex-col gap-4 rounded-[var(--radius-tile)] border border-line bg-panel p-4 shadow-tile sm:p-5 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[0.9375rem] font-semibold text-ink">{title}</h2>
          {subtitle && <p className="mt-0.5 text-[0.8125rem] text-ink-3">{subtitle}</p>}
          {figure && (
            <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
              <span className="text-[1.75rem] font-semibold leading-none tracking-[-0.02em] text-ink">{figure.value}</span>
              {figure.caption && <span className="text-[0.8125rem] text-ink-3">{figure.caption}</span>}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setAsTable(!asTable)}
          aria-pressed={asTable}
          className="flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-ink-2 ring-1 ring-line hover:text-ink"
        >
          {asTable ? <ChartBarIcon size={14} /> : <TableIcon size={14} />}
          {asTable ? 'Chart' : 'Table'}
        </button>
      </div>
      {legend && !asTable && <div className="flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] text-ink-2">{legend}</div>}
      <div className={`transition-opacity duration-200 ${dimmed ? 'opacity-50' : ''}`}>
        {asTable ? (
          <div className="max-h-80 overflow-auto rounded-lg ring-1 ring-line">
            <table className="w-full text-left text-[0.8125rem]">
              <thead className="sticky top-0 bg-panel-2 text-ink-3">
                <tr>
                  {table.columns.map((c) => (
                    <th key={c} scope="col" className="px-3 py-2 font-medium">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="tabular divide-y divide-line text-ink">
                {table.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((cell, j) => (
                      <td key={j} className="px-3 py-1.5">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          children
        )}
      </div>
    </section>
  )
}

export function LegendKey({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="size-2.5 rounded-[3px]" style={{ background: color }} aria-hidden="true" />
      {label}
    </span>
  )
}

function Tooltip({ x, y, width, children }: { x: number; y: number; width: number; children: ReactNode }) {
  const left = Math.max(0, Math.min(x - 80, width - 160))
  return (
    <div
      role="status"
      className="pointer-events-none absolute z-10 w-40 rounded-lg bg-console px-3 py-2 text-[0.8125rem] text-console-ink shadow-lg"
      style={{ left, top: Math.max(0, y - 8), transform: 'translateY(-100%)' }}
    >
      {children}
    </div>
  )
}

/* ---------- Columns over time (single series or stacked) ---------- */

export interface ColumnSeries {
  key: string
  label: string
  color: string
}

export function Columns({
  data,
  series,
  xLabel,
  format,
  yMax,
  target,
  height = 200,
}: {
  data: { x: string; values: Record<string, number> }[]
  series: ColumnSeries[]
  xLabel: (x: string) => string
  format: (v: number) => string
  yMax?: number
  target?: { value: number; label: string }
  height?: number
}) {
  const [ref, width] = useWidth<HTMLDivElement>()
  const [hover, setHover] = useState<number | null>(null)
  const padB = 24
  const padT = 14 // room for the top tick
  const padR = target ? 64 : 0 // room for the target label, outside the bars
  const totals = data.map((d) => series.reduce((s, se) => s + (d.values[se.key] ?? 0), 0))
  const ticks = niceTicks(yMax ?? Math.max(1, ...totals, target ? target.value * 1.15 : 0))
  const top = ticks[ticks.length - 1]
  // Left margin sized to the widest tick label, so labels like "100 min" never clip.
  const padL = 14 + Math.max(...ticks.map((t) => format(t).length)) * 6.6
  const plotW = Math.max(0, width - padL - padR)
  const plotH = height - padB - padT
  const slot = data.length ? plotW / data.length : 0
  const barW = Math.max(2, Math.min(24, slot * 0.66))
  const y = (v: number) => padT + plotH - (v / top) * plotH
  const labelEvery = Math.max(1, Math.ceil(data.length / Math.max(1, Math.floor(plotW / 56))))

  return (
    <div ref={ref} className="relative" style={{ height }}>
      {width > 0 && (
        <svg width={width} height={height} role="img" aria-label="Chart. Use the Table button for the values.">
          {ticks.map((t) => (
            <g key={t}>
              <line x1={padL} x2={padL + plotW} y1={y(t)} y2={y(t)} stroke="var(--grid)" strokeWidth={1} />
              <text x={padL - 8} y={y(t)} dy="0.32em" textAnchor="end" className="tabular fill-[var(--ink-3)] text-[11px]">
                {format(t)}
              </text>
            </g>
          ))}
          {target && (
            <g>
              <line x1={padL} x2={padL + plotW + 6} y1={y(target.value)} y2={y(target.value)} stroke="var(--ink-2)" strokeWidth={1} />
              <text x={padL + plotW + 10} y={y(target.value)} dy="0.32em" className="fill-[var(--ink-2)] text-[11px]">
                {target.label}
              </text>
            </g>
          )}
          {data.map((d, i) => {
            const cx = padL + slot * i + slot / 2
            let acc = 0
            const visible = series.filter((s) => (d.values[s.key] ?? 0) > 0)
            return (
              <g key={d.x}>
                {visible.map((s, si) => {
                  const v = d.values[s.key] ?? 0
                  const y0 = y(acc)
                  acc += v
                  const y1 = y(acc)
                  const isTop = si === visible.length - 1
                  // 2px surface gap between stacked segments.
                  const h = Math.max(0, y0 - y1 - (si > 0 ? 2 : 0))
                  return isTop ? (
                    <path key={s.key} d={barPath(cx - barW / 2, y1, barW, h)} fill={s.color} opacity={hover == null || hover === i ? 1 : 0.55} />
                  ) : (
                    <rect key={s.key} x={cx - barW / 2} y={y1} width={barW} height={h} fill={s.color} opacity={hover == null || hover === i ? 1 : 0.55} />
                  )
                })}
                {i % labelEvery === 0 && (
                  <text x={cx} y={height - 6} textAnchor="middle" className="fill-[var(--ink-3)] text-[11px]">
                    {xLabel(d.x)}
                  </text>
                )}
                {/* Hit target: the whole column slot, for pointer and keyboard. */}
                <rect
                  x={padL + slot * i}
                  y={padT}
                  width={slot}
                  height={plotH}
                  fill="transparent"
                  tabIndex={0}
                  aria-label={`${xLabel(d.x)}: ${series.map((s) => `${s.label} ${format(d.values[s.key] ?? 0)}`).join(', ')}`}
                  onPointerEnter={() => setHover(i)}
                  onPointerLeave={() => setHover(null)}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  className="outline-none"
                />
              </g>
            )
          })}
          <line x1={padL} x2={padL + plotW} y1={padT + plotH} y2={padT + plotH} stroke="var(--axis)" strokeWidth={1} />
        </svg>
      )}
      {hover != null && data[hover] && (
        <Tooltip x={padL + slot * hover + slot / 2} y={y(totals[hover])} width={width}>
          <p className="mb-1 text-console-ink-2">{xLabel(data[hover].x)}</p>
          {series.map((s) => (
            <p key={s.key} className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-1.5 text-console-ink-2">
                <span className="h-0.5 w-3 rounded-full" style={{ background: s.color }} />
                {s.label}
              </span>
              <strong className="tabular font-semibold">{format(data[hover].values[s.key] ?? 0)}</strong>
            </p>
          ))}
        </Tooltip>
      )}
    </div>
  )
}

/* ---------- Horizontal bars (ranked lists) ---------- */

export function HBars({
  rows,
  format,
  max,
  color = 'var(--series-amber)',
  limit,
}: {
  rows: { label: string; value: number; key?: string; swatch?: ReactNode; note?: string }[]
  format: (v: number) => string
  max?: number
  color?: string
  limit?: number
}) {
  const [expanded, setExpanded] = useState(false)
  const top = max ?? Math.max(1e-9, ...rows.map((r) => r.value))
  const shown = limit && !expanded ? rows.slice(0, limit) : rows
  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-col gap-2.5">
        {shown.map((r) => (
          <li key={r.key ?? r.label} className="grid grid-cols-[minmax(7rem,11rem)_minmax(0,1fr)_auto] items-center gap-3 text-[0.8125rem]">
            <span className="flex min-w-0 items-center gap-2 text-ink">
              {r.swatch}
              <span className="truncate" title={r.label}>{r.label}</span>
            </span>
            <span className="relative h-3" aria-hidden="true">
              <span
                className="absolute inset-y-0 left-0 rounded-r-[4px]"
                style={{ width: `${Math.max(r.value > 0 ? 1.5 : 0, (r.value / top) * 100)}%`, background: color }}
              />
            </span>
            <span className="tabular whitespace-nowrap text-right text-ink-2">
              {format(r.value)}
              {r.note && <span className="text-ink-3">{r.note.startsWith(',') ? r.note : ` ${r.note}`}</span>}
            </span>
          </li>
        ))}
      </ul>
      {limit && rows.length > limit && (
        <button type="button" onClick={() => setExpanded(!expanded)} className="w-fit rounded text-[0.8125rem] font-medium text-ink-2 underline hover:text-ink">
          {expanded ? 'Show fewer' : `Show all ${rows.length}`}
        </button>
      )}
    </div>
  )
}

/* ---------- Heatmap (weekday x hour) ---------- */

// One-hue sequential ramp (blue), stepped separately for light and dark surfaces in index.css.
const RAMP = Array.from({ length: 8 }, (_, i) => `var(--heat-${i})`)

export function Heatmap({
  cells,
  rowLabels,
  format,
}: {
  cells: number[][] // [row][hour]
  rowLabels: string[]
  format: (v: number) => string
}) {
  const ramp = RAMP
  const max = Math.max(1e-9, ...cells.flat())
  const step = (v: number) => (v <= 0 ? 0 : Math.min(ramp.length - 1, 1 + Math.floor((v / max) * (ramp.length - 1))))
  const [hover, setHover] = useState<{ r: number; h: number } | null>(null)
  const hourLabel = (h: number) => (h === 0 ? '12a' : h < 12 ? `${h}a` : h === 12 ? '12p' : `${h - 12}p`)

  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-x-auto">
        <div className="grid min-w-[620px] grid-cols-[2.75rem_repeat(24,minmax(0,1fr))] gap-[2px]">
          <span />
          {Array.from({ length: 24 }, (_, h) => (
            <span key={h} className="pb-1 text-center text-[10px] text-ink-3">{h % 3 === 0 ? hourLabel(h) : ''}</span>
          ))}
          {cells.map((row, r) => (
            <div key={r} className="contents">
              <span className="pr-2 text-right text-[11px] leading-[22px] text-ink-3">{rowLabels[r]}</span>
              {row.map((v, h) => (
                <span
                  key={h}
                  tabIndex={0}
                  aria-label={`${rowLabels[r]} ${hourLabel(h)}: ${format(v)}`}
                  onPointerEnter={() => setHover({ r, h })}
                  onPointerLeave={() => setHover(null)}
                  onFocus={() => setHover({ r, h })}
                  onBlur={() => setHover(null)}
                  className={`h-[22px] rounded-[3px] outline-none ${hover?.r === r && hover?.h === h ? 'ring-2 ring-[var(--focus)]' : ''}`}
                  style={{ background: ramp[step(v)] }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-[0.8125rem] text-ink-2">
        <span role="status" className="min-h-[1.25rem]">
          {hover ? (
            <>
              {rowLabels[hover.r]}, {hourLabel(hover.h)}: <strong className="tabular text-ink">{format(cells[hover.r][hover.h])}</strong>
            </>
          ) : (
            'Hover or tab through the grid for values.'
          )}
        </span>
        <span className="flex items-center gap-2">
          Fewer
          <span className="flex gap-[2px]" aria-hidden="true">
            {ramp.slice(1).map((c) => (
              <span key={c} className="h-2.5 w-5 rounded-[2px]" style={{ background: c }} />
            ))}
          </span>
          More busy printers
        </span>
      </div>
    </div>
  )
}
