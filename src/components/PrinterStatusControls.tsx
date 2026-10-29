import { CalendarCheckIcon, CheckCircleIcon, WrenchIcon, type Icon } from '@phosphor-icons/react'
import { useState, type FormEvent } from 'react'
import { DemoWriteError, useSetPrinterStatus } from '../data/staff'
import { explain } from '../lib/supabase'
import type { MaintenanceStatus, PublicPrinter } from '../lib/types'
import { Button, Dialog, Field, TextInput } from './ui'

const OPTIONS: { status: MaintenanceStatus; label: string; icon: Icon; placeholder?: string }[] = [
  { status: 'operational', label: 'In service', icon: CheckCircleIcon },
  { status: 'reserved', label: 'Reserved', icon: CalendarCheckIcon, placeholder: 'ENGR 1050, Tue/Thu' },
  { status: 'maintenance', label: 'Out of service', icon: WrenchIcon, placeholder: 'Nozzle replacement, back Friday' },
]

const errorText = (e: unknown) => (e instanceof DemoWriteError ? e.message : explain(e as { message?: string; code?: string }))

/**
 * Staff's quick status switch for one printer. In service applies at once; Reserved and Out of
 * service ask for an optional note that students see on the board.
 */
export function PrinterStatusControls({ printer }: { printer: Pick<PublicPrinter, 'id' | 'label' | 'maintenance_status' | 'status_note'> }) {
  const set = useSetPrinterStatus()
  const [asking, setAsking] = useState<MaintenanceStatus | null>(null)
  const [note, setNote] = useState('')
  const current = printer.maintenance_status
  const option = OPTIONS.find((o) => o.status === asking)

  const choose = (status: MaintenanceStatus) => {
    set.reset()
    if (status === 'operational') {
      if (current !== 'operational') set.mutate({ id: printer.id, status })
      return
    }
    setNote(status === current ? (printer.status_note ?? '') : '')
    setAsking(status)
  }

  const save = (e: FormEvent) => {
    e.preventDefault()
    if (!asking) return
    set.mutate({ id: printer.id, status: asking, note }, { onSuccess: () => setAsking(null) })
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div role="radiogroup" aria-label={`Status of ${printer.label}`} className="inline-flex w-fit gap-1 rounded-full bg-tint-1 p-1 ring-1 ring-inset ring-hair">
        {OPTIONS.map(({ status, label, icon: Icon }) => {
          const on = current === status
          return (
            <button
              key={status}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={set.isPending}
              onClick={() => choose(status)}
              className={`flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-medium transition-colors disabled:opacity-60 ${
                on ? 'bg-select text-select-ink' : 'text-ink-2 hover:bg-tint-2 hover:text-ink'
              }`}
            >
              <Icon size={14} weight={on ? 'fill' : 'regular'} />
              {label}
            </button>
          )
        })}
      </div>
      {set.isError && !asking && <p role="alert" className="text-xs font-medium text-alert-ink">{errorText(set.error)}</p>}

      <Dialog open={asking !== null} onClose={() => setAsking(null)} title={option ? `${option.label}: ${printer.label}` : printer.label}>
        <form onSubmit={save} className="flex flex-col gap-4" noValidate>
          <Field label="Note for students (optional)" hint="Shown on the board under the printer's status.">
            {(p) => (
              <TextInput {...p} value={note} onChange={(e) => setNote(e.target.value)} maxLength={120} placeholder={option?.placeholder} autoFocus />
            )}
          </Field>
          {set.isError && <p role="alert" className="text-sm font-medium text-alert-ink">{errorText(set.error)}</p>}
          <div className="flex justify-end gap-2">
            <Button variant="quiet" onClick={() => setAsking(null)}>Cancel</Button>
            <Button type="submit" variant="primary" loading={set.isPending}>
              Mark {option?.label.toLowerCase()}
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  )
}
