import { WarningIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { PrinterStatusControls } from '../../components/PrinterStatusControls'
import { Sheet } from '../../components/Sheet'
import { Progress, StatusLine, TimeLeft } from '../../components/Status'
import { Swatch } from '../../components/Swatch'
import type { StaffExtra } from '../../data/staffExtras'
import { ago, clock, duration } from '../../lib/format'
import { filamentText, isWorking, look } from '../../lib/phase'
import type { PrinterView } from '../../lib/printers'
import { freshSnapshot, useWatchPrinter } from '../../lib/snapshots'
import { CameraSnapshot } from './CameraSnapshot'
import { RequestPrinter } from './RequestPrinter'

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-sm text-ink-3">{label}</dt>
      <dd className="min-w-0 text-right text-sm text-ink">{children}</dd>
    </div>
  )
}

/** Everything about one printer, without the clutter of the board. */
export function PrinterSheet({
  view,
  now,
  staff,
  canManage = false,
  onClose,
}: {
  view: PrinterView | null
  now: Date
  /** Staff extras (signed-in admins only): any connection problem. */
  staff?: StaffExtra
  /** Signed-in staff: quick In service / Reserved / Out of service buttons. */
  canManage?: boolean
  onClose: () => void
}) {
  const l = view ? look(view, now) : null
  const s = view?.printer.status
  const busy = view != null && isWorking(view)
  const temps = s && s.nozzle_temper != null && s.bed_temper != null
  const camera = view != null && view.phase !== 'offline' && view.phase !== 'maintenance'
  const photo = camera ? freshSnapshot(s?.snapshot_at, now) : null
  const watch = useWatchPrinter(camera ? view.printer.id : null)

  return (
    <Sheet
      open={Boolean(view)}
      onClose={onClose}
      title={
        view && l ? (
          <span className="flex flex-col items-start gap-2">
            <StatusLine phase={view.phase} label={l.label} size="md" />
            {view.printer.label}
          </span>
        ) : (
          ''
        )
      }
    >
      {view && l && (
        <div className="flex flex-col gap-5 pt-2">
          <div className="flex flex-col gap-3 border-b border-line pb-5">
            {busy && l.minutesLeft != null ? (
              <>
                <div className="flex items-end justify-between gap-3">
                  <TimeLeft minutes={l.minutesLeft} className="text-[3rem]" />
                  <span className="sr-only">{duration(l.minutesLeft)} left</span>
                  {view.finishAt && (
                    <span className="pb-1 text-right text-sm leading-tight text-ink-2">
                      Done
                      <span className="tabular block text-base font-semibold text-ink">{clock(view.finishAt, now)}</span>
                    </span>
                  )}
                </div>
                <Progress value={view.progress} tone="busy" />
                {view.phase === 'paused' && l.detail && <p className="text-sm text-ink-2">{l.detail}</p>}
              </>
            ) : (
              <>
                <p className={`text-[1.375rem] font-semibold leading-tight tracking-[-0.015em] ${
                  l.tone === 'open' ? 'text-open-ink' : l.tone === 'alert' ? 'text-alert-ink' : 'text-ink'
                }`}>
                  {l.headline}
                </p>
                {l.detail && <p className="text-sm text-ink-2">{l.detail}</p>}
              </>
            )}
            {/* Staff get the printer's own explanation of the error, and its code. */}
            {canManage && view.error && view.phase === 'error' && (
              <p className="text-xs leading-5 text-ink-3">
                <span className="font-mono">{view.error.code}</span>
                {view.error.details && <> · {view.error.details}</>}
              </p>
            )}
          </div>

          {staff?.problem && (
            <p className="flex items-start gap-2 rounded-[14px] bg-[color-mix(in_oklab,var(--alert)_12%,transparent)] px-3.5 py-3 text-sm text-ink">
              <WarningIcon size={18} weight="fill" className="mt-px shrink-0 text-alert-ink" />
              <span>
                <span className="font-semibold">Connection: </span>
                {staff.problem}
              </span>
            </p>
          )}

          {photo && <CameraSnapshot printerId={view.printer.id} takenAt={photo} paused={watch.paused} onResume={watch.resume} />}

          <dl className="divide-y divide-line border-y border-line">
            {busy && view.progress != null && (
              <Row label="Progress">
                <span className="tabular">
                  {Math.round(view.progress)}%
                  {s?.layer_num != null && s.total_layer_num ? `, layer ${s.layer_num} of ${s.total_layer_num}` : ''}
                </span>
              </Row>
            )}
            {s?.job_name && busy && (
              <Row label="File">
                <span className="break-all">{s.job_name}</span>
              </Row>
            )}
            <Row label="Filament">
              <span className="inline-flex items-center gap-2">
                <Swatch hex={view.printer.filament_color} size={14} />
                {filamentText(view) ?? 'Unknown'}
              </span>
            </Row>
            {temps && view.phase !== 'offline' && (
              <Row label="Temperatures">
                <span className="tabular">
                  Nozzle {Math.round(s.nozzle_temper!)}°C, bed {Math.round(s.bed_temper!)}°C
                </span>
              </Row>
            )}
            <Row label="Model">Bambu Lab {view.printer.model}</Row>
            <Row label="Last update">{view.lastSeen ? ago(view.lastSeen, now) : 'Never'}</Row>
          </dl>

          {/* Staff manage printers themselves, so they get the status switch instead. */}
          {!canManage && <RequestPrinter printerId={view.printer.id} printer={view.printer.label} />}

          {canManage && (
            <section aria-labelledby="sheet-staff" className="flex flex-col gap-2.5">
              <h3 id="sheet-staff" className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-3">Staff</h3>
              <PrinterStatusControls printer={view.printer} />
            </section>
          )}
        </div>
      )}
    </Sheet>
  )
}
