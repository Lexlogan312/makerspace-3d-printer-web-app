import { CameraIcon, FileIcon, WarningIcon } from '@phosphor-icons/react'
import * as m from 'motion/react-m'
import { memo, useState, type CSSProperties } from 'react'
import type { StaffExtra } from '../data/staffExtras'
import { filamentText, isWorking, look, spoken, TONE_COLOR } from '../lib/phase'
import type { PrinterView } from '../lib/printers'
import { freshSnapshot, snapshotUrl } from '../lib/snapshots'
import { Progress, StatusLine, TimeLeft } from './Status'
import { Swatch } from './Swatch'

/**
 * One printer. Every card has the same anatomy so twenty of them compare at a glance:
 * status, name, the one number (time left) or a short headline, then the loaded filament.
 */
export const PrinterTile = memo(function PrinterTile({
  view,
  now,
  showPhoto = false,
  staff,
  onOpen,
}: {
  view: PrinterView
  now: Date
  /** Show the latest camera photo (the board's Photos switch). */
  showPhoto?: boolean
  /** Staff extras: the print's file name and any connection problem. */
  staff?: StaffExtra
  onOpen: (id: string) => void
}) {
  // The phase the tile first rendered with: once it changes, each change replays a short highlight.
  const [initialPhase] = useState(view.phase)
  const l = look(view, now)
  const working = isWorking(view)
  const out = view.phase === 'offline' || view.phase === 'maintenance'
  const filament = filamentText(view)
  const photo = out ? null : freshSnapshot(view.printer.status?.snapshot_at, now)

  return (
    <m.li layout="position" transition={{ type: 'spring', stiffness: 380, damping: 36 }} className="list-none">
      <button
        type="button"
        onClick={() => onOpen(view.printer.id)}
        aria-label={spoken(view, now)}
        style={{ '--spill': TONE_COLOR[l.tone] } as CSSProperties}
        className={[
          'glass glass-lift spill group relative flex h-full w-full flex-col gap-3 overflow-hidden rounded-[var(--radius-tile)] p-3.5 text-left sm:p-4',
          'transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]',
          view.phase === 'error' ? 'outline-2 -outline-offset-2 outline-solid outline-alert/70' : '',
        ].join(' ')}
      >
        {view.phase !== initialPhase && (
          <span key={view.phase} aria-hidden="true" className="just-changed pointer-events-none absolute inset-0 z-10 rounded-[inherit]" />
        )}

        <span className="flex items-center justify-between gap-2">
          <StatusLine phase={view.phase} label={l.label} />
          {photo && !showPhoto && <CameraIcon size={15} className="shrink-0 text-ink-3" aria-hidden="true" />}
        </span>

        <span className="line-clamp-2 min-h-[2.5em] text-[0.9375rem] font-semibold leading-tight tracking-[-0.01em] text-ink [overflow-wrap:anywhere]">
          {view.printer.label}
        </span>

        {/* The one number (with its progress), or a short headline. */}
        <span className="flex flex-col gap-2">
          {working && l.minutesLeft != null ? (
            <>
              <TimeLeft minutes={l.minutesLeft} className={`text-[2rem] sm:text-[2.25rem] ${view.phase === 'paused' ? 'opacity-60' : ''}`} />
              <span className="flex items-center gap-2.5">
                <Progress value={view.progress} tone="busy" className="flex-1" />
                {view.progress != null && (
                  <span className="tabular shrink-0 text-xs font-semibold text-ink-2" aria-hidden="true">
                    {Math.round(view.progress)}%
                  </span>
                )}
              </span>
            </>
          ) : (
            <span
              className={`text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] ${
                l.tone === 'open' ? 'text-open-ink' : l.tone === 'alert' ? 'text-alert-ink' : 'text-ink-2'
              }`}
            >
              {l.headline}
            </span>
          )}
          {l.detail && <span className="text-[0.8125rem] leading-snug text-ink-2">{l.detail}</span>}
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
            className="aspect-video w-full rounded-[var(--radius-inset)] bg-tint-1 object-cover ring-1 ring-inset ring-hair"
          />
        )}

        <span className="mt-auto flex flex-col gap-1.5 border-t border-hair pt-3">
          <span className="flex min-w-0 items-center gap-2 text-[0.8125rem] font-medium text-ink">
            <Swatch hex={view.printer.filament_color} size={14} />
            <span className="truncate">{filament ?? 'Filament unknown'}</span>
          </span>
          {staff?.job && working && (
            <span className="flex min-w-0 items-center gap-1.5 text-xs text-ink-3" title={staff.job}>
              <FileIcon size={13} className="shrink-0" aria-hidden="true" />
              <span className="truncate">{staff.job}</span>
            </span>
          )}
          {staff?.problem && (
            <span className="flex min-w-0 items-start gap-1.5 text-xs font-medium text-alert-ink">
              <WarningIcon size={13} weight="fill" className="mt-px shrink-0" aria-hidden="true" />
              <span className="line-clamp-2">{staff.problem}</span>
            </span>
          )}
        </span>
      </button>
    </m.li>
  )
})

export function TileSkeleton() {
  return (
    <li className="list-none">
      <div className="glass flex h-full flex-col gap-3 rounded-[var(--radius-tile)] p-3.5 sm:p-4" aria-hidden="true">
        <div className="h-4 w-16 animate-pulse rounded-full bg-tint-2" />
        <div className="h-[2.5em] w-3/4 animate-pulse rounded-lg bg-tint-1" />
        <div className="flex flex-col gap-2">
          <div className="h-8 w-24 animate-pulse rounded-lg bg-tint-2" />
          <div className="h-1.5 w-full rounded-full bg-tint-1" />
        </div>
        <div className="mt-auto border-t border-hair pt-3">
          <div className="h-3.5 w-1/2 animate-pulse rounded bg-tint-1" />
        </div>
      </div>
    </li>
  )
}
