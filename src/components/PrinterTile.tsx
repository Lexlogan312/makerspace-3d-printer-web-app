import { FileIcon, WarningIcon } from '@phosphor-icons/react'
import * as m from 'motion/react-m'
import { memo, useState } from 'react'
import type { StaffExtra } from '../data/staffExtras'
import { isWorking, look, spoken, type Tone } from '../lib/phase'
import type { PrinterView } from '../lib/printers'
import { freshSnapshot, snapshotUrl } from '../lib/snapshots'
import { Progress, TimeLeft } from './Status'
import { Swatch } from './Swatch'

// The state word is ink, like the time; the bar under it carries the colour. Only a fault keeps
// its colour in the word too, so it stands out.
const WORD: Record<Tone, string> = { open: 'text-ink', busy: 'text-ink', alert: 'text-alert-ink', idle: 'text-ink-3' }
const BAR: Record<Tone, string> = { open: 'bg-open', busy: 'bg-busy', alert: 'bg-alert', idle: 'bg-idle/60' }

/**
 * One printer. Every card has the same four rows in every state, so a row of mixed states stays
 * level with no gaps: name and filament; the one big thing (time left, or the state in its
 * colour); a bar (progress, or a full bar in the state's colour); one short line of detail.
 */
export const PrinterTile = memo(function PrinterTile({
  view,
  now,
  showPhoto = false,
  staffView = false,
  staff,
  onOpen,
}: {
  view: PrinterView
  now: Date
  /** Show the latest camera photo (the board's Photos switch). */
  showPhoto?: boolean
  /** Signed-in staff: every card gets a line for the print's file name or a connection problem. */
  staffView?: boolean
  staff?: StaffExtra
  onOpen: (id: string) => void
}) {
  // The phase the tile first rendered with: once it changes, each change replays a short highlight.
  const [initialPhase] = useState(view.phase)
  const l = look(view, now)
  const working = isWorking(view)
  const out = view.phase === 'offline' || view.phase === 'maintenance'
  const { filament_type: type, filament_color: hex } = view.printer
  const photo = showPhoto && !out ? freshSnapshot(view.printer.status?.snapshot_at, now) : null
  const pct = view.progress != null ? Math.round(view.progress) : null
  const detail = working ? (view.phase === 'preparing' ? ['Heating up', l.detail].filter(Boolean).join(' · ') : (l.detail ?? l.headline)) : l.detail

  return (
    <m.li layout="position" transition={{ type: 'spring', stiffness: 380, damping: 36 }} className="flex list-none">
      <button
        type="button"
        onClick={() => onOpen(view.printer.id)}
        aria-label={spoken(view, now)}
        className={[
          'glass glass-lift group relative flex w-full flex-col gap-2.5 overflow-hidden rounded-[var(--radius-tile)] p-3.5 text-left sm:p-4',
          'transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]',
          view.phase === 'error' ? 'outline-2 -outline-offset-2 outline-solid outline-alert/70' : '',
        ].join(' ')}
      >
        {view.phase !== initialPhase && (
          <span key={view.phase} aria-hidden="true" className="just-changed pointer-events-none absolute inset-0 z-10 rounded-[inherit]" />
        )}

        <span className="flex min-w-0 items-center justify-between gap-2">
          <span className="truncate text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">{view.printer.label}</span>
          {(hex || type) && (
            <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-ink-2">
              <Swatch hex={hex} size={12} />
              {type}
            </span>
          )}
        </span>

        {showPhoto &&
          (photo ? (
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
          ) : (
            <span aria-hidden="true" className="grid aspect-video w-full place-items-center rounded-[var(--radius-inset)] bg-tint-1 text-xs text-ink-3">
              No recent photo
            </span>
          ))}

        <span className="flex h-8 items-end justify-between gap-2">
          {working && l.minutesLeft != null ? (
            <TimeLeft minutes={l.minutesLeft} className={`text-[1.75rem] sm:text-[2rem] ${view.phase === 'paused' ? 'opacity-55' : ''}`} />
          ) : (
            <span className={`truncate text-[1.0625rem] font-semibold leading-tight tracking-[-0.015em] sm:text-[1.1875rem] ${WORD[l.tone]}`}>{l.label}</span>
          )}
          {working && pct != null && (
            <span className="tabular shrink-0 text-base font-semibold leading-none text-ink-2" aria-hidden="true">
              {pct}%
            </span>
          )}
        </span>

        {working ? (
          <Progress value={view.progress} tone="busy" />
        ) : (
          <span aria-hidden="true" className={`block h-1.5 w-full rounded-full ${BAR[l.tone]}`} />
        )}

        <span className="block min-h-4 truncate text-xs leading-4 text-ink-3">{detail}</span>

        {staffView && (
          <span className="-mt-0.5 flex min-h-[1.0625rem] min-w-0 items-center gap-1.5 border-t border-hair pt-2 text-xs">
            {staff?.problem ? (
              <>
                <WarningIcon size={13} weight="fill" className="shrink-0 text-alert-ink" aria-hidden="true" />
                <span className="truncate font-medium text-alert-ink" title={staff.problem}>
                  {staff.problem}
                </span>
              </>
            ) : staff?.job && working ? (
              <>
                <FileIcon size={13} className="shrink-0 text-ink-3" aria-hidden="true" />
                <span className="truncate text-ink-2" title={staff.job}>
                  {staff.job}
                </span>
              </>
            ) : null}
          </span>
        )}
      </button>
    </m.li>
  )
})

export function TileSkeleton() {
  return (
    <li className="list-none">
      <div className="glass flex flex-col gap-2.5 rounded-[var(--radius-tile)] p-3.5 sm:p-4" aria-hidden="true">
        <div className="flex justify-between gap-2">
          <div className="h-4 w-1/2 animate-pulse rounded bg-tint-2" />
          <div className="h-3 w-10 animate-pulse rounded bg-tint-1" />
        </div>
        <div className="flex h-8 items-end">
          <div className="h-6 w-20 animate-pulse rounded-lg bg-tint-2" />
        </div>
        <div className="h-1.5 w-full rounded-full bg-tint-1" />
        <div className="h-4 w-2/3 animate-pulse rounded bg-tint-1" />
      </div>
    </li>
  )
}
