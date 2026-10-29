import { CalendarCheckIcon, CheckCircleIcon, FileIcon, WarningCircleIcon, WarningIcon, WifiSlashIcon, WrenchIcon, type Icon } from '@phosphor-icons/react'
import * as m from 'motion/react-m'
import { memo, useState, type ReactNode } from 'react'
import type { StaffExtra } from '../data/staffExtras'
import { isWorking, look, spoken } from '../lib/phase'
import type { Phase, PrinterView } from '../lib/printers'
import { freshSnapshot, snapshotUrl } from '../lib/snapshots'
import { Progress, TimeLeft } from './Status'
import { Swatch } from './Swatch'

/** Short cards (not printing): an icon and a word say the state. */
const STATE: Partial<Record<Phase, { icon: Icon; tint: string; word: string }>> = {
  open: { icon: CheckCircleIcon, tint: 'text-open', word: 'text-ink' },
  error: { icon: WarningCircleIcon, tint: 'text-alert', word: 'text-alert-ink' },
  offline: { icon: WifiSlashIcon, tint: 'text-idle-ink', word: 'text-ink-2' },
  maintenance: { icon: WrenchIcon, tint: 'text-idle-ink', word: 'text-ink-2' },
  reserved: { icon: CalendarCheckIcon, tint: 'text-idle-ink', word: 'text-ink-2' },
}

/**
 * One printer. The board shows them in sections, so each section can use the card it needs:
 * printing printers get the full card (name and filament; time left; progress; when it's done;
 * the file name),
 * every other state a short one (name and filament; an icon and the state; a detail line when
 * there is one). Cards within a section always match, so rows stay level.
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
  /** Staff extras (signed in): a connection problem, shown in place of the file name. */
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
  const job = view.printer.status?.job_name ?? null

  const photoEl = photo ? (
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
  ) : null

  const problem = staff?.problem ? (
    <span className="flex min-w-0 items-center gap-1.5 text-xs">
      <WarningIcon size={13} weight="fill" className="shrink-0 text-alert-ink" aria-hidden="true" />
      <span className="truncate font-medium text-alert-ink" title={staff.problem}>
        {staff.problem}
      </span>
    </span>
  ) : null

  const head = (
    <span className="flex min-w-0 items-center justify-between gap-2">
      <span className="truncate text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">{view.printer.label}</span>
      {(hex || type) && (
        <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-ink-2">
          <Swatch hex={hex} size={12} />
          {type}
        </span>
      )}
    </span>
  )

  if (!working) {
    const s = STATE[view.phase] ?? STATE.offline!
    const StateIcon = s.icon
    return (
      <Shell view={view} now={now} initialPhase={initialPhase} onOpen={onOpen} className="gap-2 p-3.5 sm:p-4">
        {head}
        <span className="flex min-w-0 items-center gap-1.5">
          <StateIcon size={20} weight="fill" className={`shrink-0 ${s.tint}`} aria-hidden="true" />
          <span className={`truncate text-[1.0625rem] font-semibold leading-tight tracking-[-0.015em] ${s.word}`}>{l.label}</span>
        </span>
        {l.detail && <span className="block truncate text-xs leading-4 text-ink-3">{l.detail}</span>}
        {problem}
        {showPhoto && photoEl}
      </Shell>
    )
  }

  const detail = view.phase === 'preparing' ? ['Heating up', l.detail].filter(Boolean).join(' · ') : (l.detail ?? l.headline)
  return (
    <Shell view={view} now={now} initialPhase={initialPhase} onOpen={onOpen} className="gap-2.5 p-3.5 sm:p-4">
      {head}

      {showPhoto &&
        (photoEl ?? (
          <span aria-hidden="true" className="grid aspect-video w-full place-items-center rounded-[var(--radius-inset)] bg-tint-1 text-xs text-ink-3">
            No recent photo
          </span>
        ))}

      <span className="flex h-8 items-end justify-between gap-2">
        {l.minutesLeft != null ? (
          <TimeLeft minutes={l.minutesLeft} className={`text-[1.75rem] sm:text-[2rem] ${view.phase === 'paused' ? 'opacity-55' : ''}`} />
        ) : (
          <span className="truncate text-[1.0625rem] font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-[1.1875rem]">{l.label}</span>
        )}
        {pct != null && (
          <span className="tabular shrink-0 text-base font-semibold leading-none text-ink-2" aria-hidden="true">
            {pct}%
          </span>
        )}
      </span>

      <Progress value={view.progress} tone="busy" />

      <span className="block min-h-4 truncate text-xs leading-4 text-ink-3">{detail}</span>

      {/* The file name, on every printing card (kept even when empty, so the cards stay level). */}
      <span className="-mt-0.5 flex min-h-[1.0625rem] min-w-0 items-center gap-1.5 border-t border-hair pt-2 text-xs">
        {problem ??
          (job ? (
            <>
              <FileIcon size={13} className="shrink-0 text-ink-3" aria-hidden="true" />
              <span className="truncate text-ink-2" title={job}>
                {job}
              </span>
            </>
          ) : null)}
      </span>
    </Shell>
  )
})

/** The card itself: a glass button that opens the printer's details. */
function Shell({
  view,
  now,
  initialPhase,
  onOpen,
  className,
  children,
}: {
  view: PrinterView
  now: Date
  initialPhase: Phase
  onOpen: (id: string) => void
  className: string
  children: ReactNode
}) {
  return (
    <m.li layout="position" transition={{ type: 'spring', stiffness: 380, damping: 36 }} className="flex list-none">
      <button
        type="button"
        onClick={() => onOpen(view.printer.id)}
        aria-label={spoken(view, now)}
        className={[
          'glass glass-lift group relative flex w-full flex-col overflow-hidden rounded-[var(--radius-tile)] text-left',
          'transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985]',
          view.phase === 'error' ? 'outline-2 -outline-offset-2 outline-solid outline-alert/70' : '',
          className,
        ].join(' ')}
      >
        {view.phase !== initialPhase && (
          <span key={view.phase} aria-hidden="true" className="just-changed pointer-events-none absolute inset-0 z-10 rounded-[inherit]" />
        )}
        {children}
      </button>
    </m.li>
  )
}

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
