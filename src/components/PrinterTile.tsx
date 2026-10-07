import * as m from 'motion/react-m'
import { memo, useState, type CSSProperties } from 'react'
import { look, spoken, filamentText, SPILL } from '../lib/phase'
import type { PrinterView } from '../lib/printers'
import { Lamp } from './Lamp'
import { NamePlate } from './NamePlate'
import { Readout, SegmentBar } from './Readout'
import { Swatch } from './Swatch'

/**
 * One machine. Every tile has the same anatomy at the same scale so twenty of them compare at
 * a glance: a dark glass control panel (name plate, lamp, display window) over an enamel body
 * (one detail line, the loaded filament).
 */
export const PrinterTile = memo(function PrinterTile({
  view,
  now,
  index = 0,
  onOpen,
}: {
  view: PrinterView
  now: Date
  /** Position on the board, used to stagger the power-on. */
  index?: number
  onOpen: (id: string) => void
}) {
  // The phase the tile first rendered with: once it changes, each change replays a short highlight.
  const [initialPhase] = useState(view.phase)
  const l = look(view, now)
  const out = view.phase === 'offline' || view.phase === 'maintenance'
  const busy = view.phase === 'printing' || view.phase === 'preparing' || view.phase === 'paused'
  const filament = filamentText(view)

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
        className={[
          'group relative flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-tile)] bg-panel text-left shadow-tile',
          'transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-tile-hover active:translate-y-0 active:scale-[0.985]',
          out ? 'outline-2 -outline-offset-2 outline-dashed outline-line-strong' : '',
          view.phase === 'error' ? 'outline-2 -outline-offset-2 outline-solid outline-alert' : '',
        ].join(' ')}
      >
        {view.phase !== initialPhase && (
          <span key={view.phase} aria-hidden="true" className="just-changed pointer-events-none absolute inset-0 z-10 rounded-[inherit]" />
        )}

        {/* Control panel: name plate, lamp and display window on dark glass. */}
        <span className="on-glass glass-panel flex flex-col gap-3 p-3 sm:p-3.5" style={{ '--spill': SPILL[l.tone] } as CSSProperties}>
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
        </span>

        {/* Body: what it means and what's loaded. */}
        <span className="flex flex-1 flex-col gap-3 p-3 sm:p-3.5">
          <span className={`text-[0.8125rem] leading-snug ${view.phase === 'error' ? 'font-medium text-alert' : 'text-ink-2'}`}>{l.detail}</span>
          <span className="mt-auto flex items-center gap-2 text-[0.8125rem] font-medium text-ink">
            <Swatch hex={view.printer.filament_color} size={14} />
            <span className="truncate">{filament ?? 'Filament unknown'}</span>
          </span>
        </span>
      </button>
    </m.li>
  )
})

export function TileSkeleton() {
  return (
    <li className="list-none">
      <div className="flex h-full flex-col overflow-hidden rounded-[var(--radius-tile)] bg-panel shadow-tile">
        <div className="glass-panel flex flex-col gap-3 p-3 sm:p-3.5">
          <div className="flex h-12 justify-between">
            <div className="h-6 w-2/3 animate-pulse rounded-[8px] bg-white/[0.07]" />
            <div className="mt-2 size-2.5 rounded-full bg-white/10" />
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
