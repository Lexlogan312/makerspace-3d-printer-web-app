import * as m from 'motion/react-m'
import { memo, useState } from 'react'
import { look, spoken, filamentText } from '../lib/phase'
import type { PrinterView } from '../lib/printers'
import { Lamp } from './Lamp'
import { NamePlate } from './NamePlate'
import { Readout, SegmentBar } from './Readout'
import { Swatch } from './Swatch'

/**
 * One machine. Every tile has the same anatomy at the same scale so twenty of them compare at
 * a glance: name and lamp, the display window, one detail line, the loaded filament.
 */
export const PrinterTile = memo(function PrinterTile({
  view,
  now,
  onOpen,
}: {
  view: PrinterView
  now: Date
  onOpen: (id: string) => void
}) {
  // The phase the tile first rendered with: once it changes, each change replays a short highlight.
  const [initialPhase] = useState(view.phase)
  const l = look(view, now)
  const out = view.phase === 'offline' || view.phase === 'maintenance'
  const busy = view.phase === 'printing' || view.phase === 'preparing' || view.phase === 'paused'
  const filament = filamentText(view)

  return (
    <m.li layout="position" transition={{ type: 'spring', stiffness: 380, damping: 36 }} className="list-none">
      <button
        type="button"
        onClick={() => onOpen(view.printer.id)}
        aria-label={spoken(view, now)}
        className={[
          'group relative flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-tile)] bg-panel text-left shadow-tile',
          'transition-transform duration-150 ease-out active:scale-[0.985]',
          'hover:bg-[color-mix(in_oklab,var(--panel),var(--ink)_3%)]',
          out ? 'border border-dashed border-line-strong' : 'border border-line',
          view.phase === 'error' ? 'border-alert' : '',
        ].join(' ')}
      >
        {view.phase !== initialPhase && (
          <span key={view.phase} aria-hidden="true" className="just-changed pointer-events-none absolute inset-0 rounded-[inherit]" />
        )}
        {/* Control strip: the machine's name plate, lamp and display window. */}
        <span className="flex flex-col gap-2.5 border-b border-line bg-panel-2 p-3 sm:p-3.5">
        <span className="flex h-12 items-start justify-between gap-2">
          <NamePlate className="text-[0.9375rem]">{view.printer.label}</NamePlate>
          <span className="mt-2">
            <Lamp phase={view.phase} />
          </span>
        </span>

        <span className={`flex flex-col gap-2 rounded-[var(--radius-window)] bg-window px-2.5 pb-2 pt-2.5 ${out ? 'opacity-80' : ''}`}>
          <span className="flex h-9 items-center justify-end sm:h-10">
            <Readout
              kind={l.window.kind}
              text={l.window.text}
              tone={l.tone}
              className={`${l.window.kind === 'time' ? 'text-[1.9rem] sm:text-[2.15rem]' : 'text-[1.45rem] sm:text-[1.6rem]'} ${view.phase === 'paused' ? 'opacity-60' : ''}`}
            />
          </span>
          <SegmentBar value={busy ? view.progress : null} tone={l.tone} />
        </span>
        </span>

        {/* Body: what it means and what's loaded. */}
        <span className="flex flex-1 flex-col gap-2.5 p-3 sm:p-3.5">
        <span className={`text-[0.8125rem] leading-snug ${view.phase === 'error' ? 'font-medium text-alert' : 'text-ink-2'}`}>{l.detail}</span>

        <span className="mt-auto flex items-center gap-1.5 text-[0.8125rem] text-ink-2">
          <Swatch hex={view.printer.filament_color} />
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
      <div className="flex h-full flex-col gap-2.5 rounded-[var(--radius-tile)] border border-line bg-panel p-3 shadow-tile sm:p-3.5">
        <div className="flex h-12 justify-between">
          <div className="h-4 w-2/3 animate-pulse rounded bg-panel-2" />
          <div className="mt-1 size-2.5 rounded-full bg-panel-2" />
        </div>
        <div className="h-[3.6rem] rounded-[var(--radius-window)] bg-window/90" />
        <div className="h-3 w-4/5 animate-pulse rounded bg-panel-2" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-panel-2" />
      </div>
    </li>
  )
}
