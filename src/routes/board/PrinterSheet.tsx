import type { CSSProperties, ReactNode } from 'react'
import { Lamp } from '../../components/Lamp'
import { NamePlate } from '../../components/NamePlate'
import { Readout, SegmentBar } from '../../components/Readout'
import { Sheet } from '../../components/Sheet'
import { CameraSnapshot } from './CameraSnapshot'
import { Swatch } from '../../components/Swatch'
import { ago } from '../../lib/format'
import { filamentText, look, SPILL } from '../../lib/phase'
import { freshSnapshot, useWatchPrinter } from '../../lib/snapshots'
import type { PrinterView } from '../../lib/printers'

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-sm text-ink-3">{label}</dt>
      <dd className="min-w-0 text-right text-sm text-ink">{children}</dd>
    </div>
  )
}

/** Everything about one printer, without the clutter of the board. */
export function PrinterSheet({ view, now, onClose }: { view: PrinterView | null; now: Date; onClose: () => void }) {
  const l = view ? look(view, now) : null
  const s = view?.printer.status
  const busy = view && (view.phase === 'printing' || view.phase === 'preparing' || view.phase === 'paused')
  const temps = s && s.nozzle_temper != null && s.bed_temper != null
  const camera = view != null && view.phase !== 'offline' && view.phase !== 'maintenance'
  const photo = camera ? freshSnapshot(s?.snapshot_at, now) : null
  useWatchPrinter(camera ? view.printer.id : null)

  return (
    <Sheet
      open={Boolean(view)}
      onClose={onClose}
      title={
        view ? (
          <span className="flex items-center gap-3">
            <NamePlate className="px-2.5 py-1.5">{view.printer.label}</NamePlate>
            <Lamp phase={view.phase} size={12} />
          </span>
        ) : (
          ''
        )
      }
    >
      {view && l && (
        <div className="flex flex-col gap-5 pt-2">
          <div className="spill rounded-[20px] p-2.5" style={{ '--spill': SPILL[l.tone] } as CSSProperties}>
            <div className="window-lit flex flex-col gap-3.5 rounded-[13px] p-4">
              <div className="flex items-end justify-end gap-3">
                <span className="sr-only">{l.name}</span>
                <Readout kind={l.window.kind} text={l.window.text} tone={l.tone} className="text-[3.5rem]" />
              </div>
              <SegmentBar value={busy ? view.progress : null} tone={l.tone} segments={28} running={view.phase === 'printing'} />
            </div>
          </div>

          <p className="text-[0.9375rem] leading-relaxed text-ink">{l.detail}.</p>

          {photo && <CameraSnapshot printerId={view.printer.id} takenAt={photo} />}

          <dl className="divide-y divide-line border-y border-line">
            {busy && view.progress != null && (
              <Row label="Progress">
                <span className="tabular">
                  {Math.round(view.progress)}%
                  {s?.layer_num != null && s.total_layer_num ? `, layer ${s.layer_num} of ${s.total_layer_num}` : ''}
                </span>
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

        </div>
      )}
    </Sheet>
  )
}
