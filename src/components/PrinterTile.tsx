import * as m from 'motion/react-m'
import { CameraIcon } from '@phosphor-icons/react'
import { memo, useState, type CSSProperties } from 'react'
import { look, spoken, filamentText, SPILL } from '../lib/phase'
import type { PrinterView } from '../lib/printers'
import { freshSnapshot, snapshotUrl } from '../lib/snapshots'
import { Lamp } from './Lamp'
import { NamePlate } from './NamePlate'
import { Readout, SegmentBar } from './Readout'
import { Swatch } from './Swatch'

/**
 * One machine. Every tile has the same anatomy at the same scale so twenty of them compare at
 * a glance: one frosted pane with a control area (name plate, lamp, display window) above a
 * hairline and a body (one detail line, the loaded filament).
 */
export const PrinterTile = memo(function PrinterTile({
  view,
  now,
  index = 0,
  showPhoto = false,
  onOpen,
}: {
  view: PrinterView
  now: Date
  /** Position on the board, used to stagger the power-on. */
  index?: number
  /** Show the latest camera photo under the display (the board's Photos switch). */
  showPhoto?: boolean
  onOpen: (id: string) => void
}) {
  // The phase the tile first rendered with: once it changes, each change replays a short highlight.
  const [initialPhase] = useState(view.phase)
  const l = look(view, now)
  const out = view.phase === 'offline' || view.phase === 'maintenance'
  const busy = view.phase === 'printing' || view.phase === 'preparing' || view.phase === 'paused'
  const filament = filamentText(view)
  const photo = busy ? freshSnapshot(view.printer.status?.snapshot_at, now) : null

  return (
    <m.li
      layout="position"
      transition={{ type: 'spring', stiffness: 380, damping: 36 }}
      className="list-none"
      style={{ '--i': index } as CSSProperties}
    >
      <button
        type="button"
        onClick={() => onOpen(view.printer.id)}
        aria-label={spoken(view, now)}
        style={{ '--spill': SPILL[l.tone] } as CSSProperties}
        className={[
          'glass glass-lift spill group relative flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-tile)] text-left',
          'transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]',
          out ? 'outline-2 -outline-offset-2 outline-dashed outline-line-strong' : '',
          view.phase === 'error' ? 'outline-2 -outline-offset-2 outline-solid outline-alert' : '',
        ].join(' ')}
      >
        {view.phase !== initialPhase && (
          <span key={view.phase} aria-hidden="true" className="just-changed pointer-events-none absolute inset-0 z-10 rounded-[inherit]" />
        )}

        {/* Control panel: name plate, lamp and display window. The readout's colour lights the pane. */}
        <span className="flex flex-col gap-3 p-3 sm:p-3.5">
          <span className="flex h-12 items-start justify-between gap-2">
            <NamePlate tone="glass" className="text-[0.9375rem]">
              {view.printer.label}
            </NamePlate>
            <span className="mr-0.5 mt-2">
              <Lamp phase={view.phase} />
            </span>
          </span>

          <span className={`window-lit flex flex-col gap-2.5 rounded-[var(--radius-window)] px-2.5 pb-2.5 pt-3 ${out ? 'opacity-75' : ''}`}>
            {/* The readout scales with its window: the widest reading (OPEN, or a 10+ hour time) is 3.6em. */}
            <span className="@container flex h-10 items-center justify-end sm:h-12">
              <Readout
                kind={l.window.kind}
                text={l.window.text}
                tone={l.tone}
                className={`text-[length:min(2.6rem,27.5cqw)] ${view.phase === 'paused' ? 'opacity-60' : ''}`}
              />
            </span>
            <SegmentBar value={busy ? view.progress : null} tone={l.tone} running={view.phase === 'printing'} />
          </span>

          {photo && showPhoto && (
            <img
              src={snapshotUrl(view.printer.id, photo)}
              alt=""
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              onError={(e) => (e.currentTarget.style.visibility = 'hidden')}
              className="aspect-video w-full rounded-[var(--radius-window)] bg-tint-1 object-cover ring-1 ring-inset ring-hair"
            />
          )}
        </span>

        {/* Body: what it means and what's loaded. */}
        <span className="flex flex-1 flex-col gap-2.5 border-t border-hair px-3 pb-3 pt-2.5 sm:px-3.5 sm:pb-3.5">
          <span className={`text-[0.8125rem] leading-snug ${view.phase === 'error' ? 'font-medium text-alert' : 'text-ink-2'}`}>{l.detail}</span>
          <span className="mt-auto flex items-center gap-2 text-[0.8125rem] font-medium text-ink">
            <Swatch hex={view.printer.filament_color} size={14} />
            <span className="min-w-0 flex-1 truncate">{filament ?? 'Filament unknown'}</span>
            {photo && !showPhoto && <CameraIcon size={14} className="shrink-0 text-ink-3" aria-hidden="true" />}
            {busy && view.phase !== 'paused' && view.progress != null && (
              <span className="tabular shrink-0 text-xs font-semibold text-ink-2" aria-hidden="true">
                {Math.round(view.progress)}%
              </span>
            )}
          </span>
        </span>
      </button>
    </m.li>
  )
})

export function TileSkeleton() {
  return (
    <li className="list-none">
      <div className="glass flex h-full flex-col overflow-hidden rounded-[var(--radius-tile)]">
        <div className="spill flex flex-col gap-3 p-3 sm:p-3.5">
          <div className="flex h-12 justify-between">
            <div className="h-6 w-2/3 animate-pulse rounded-[8px] bg-tint-2" />
            <div className="mt-2 size-2.5 rounded-full bg-tint-2" />
          </div>
          <div className="window-lit h-[4.4rem] rounded-[var(--radius-window)] sm:h-[5.15rem]" />
        </div>
        <div className="flex flex-col gap-3 p-3 sm:p-3.5">
          <div className="h-3 w-4/5 animate-pulse rounded bg-panel-2" />
          <div className="h-3 w-1/2 animate-pulse rounded bg-panel-2" />
        </div>
      </div>
    </li>
  )
}
