import { CalendarCheckIcon, CaretDownIcon, CheckCircleIcon, CheckIcon, WrenchIcon, type Icon } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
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
 *
 * `compact` (the staff table) shows one button with the current status that opens a short menu;
 * otherwise (the printer details) all three options are shown side by side.
 */
export function PrinterStatusControls({
  printer,
  compact = false,
}: {
  printer: Pick<PublicPrinter, 'id' | 'label' | 'maintenance_status' | 'status_note'>
  compact?: boolean
}) {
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

  const dialog = (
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
  )

  if (compact) {
    return (
      <>
        <StatusMenu printer={printer} current={current} busy={set.isPending} onChoose={choose} />
        {set.isError && !asking && <p role="alert" className="mt-1 text-xs font-medium text-alert-ink">{errorText(set.error)}</p>}
        {dialog}
      </>
    )
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div role="radiogroup" aria-label={`Status of ${printer.label}`} className="grid w-full grid-cols-3 gap-1 rounded-full bg-tint-1 p-1 ring-1 ring-inset ring-hair">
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
              className={`flex h-9 min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-1.5 text-[0.8125rem] font-medium transition-colors disabled:opacity-60 ${
                on ? 'bg-select text-select-ink' : 'text-ink-2 hover:bg-tint-2 hover:text-ink'
              }`}
            >
              {/* Phones: no icon, so the three labels fit side by side without widening the sheet. */}
              <Icon size={14} weight={on ? 'fill' : 'regular'} className="hidden shrink-0 min-[400px]:block" />
              <span className="truncate">{label}</span>
            </button>
          )
        })}
      </div>
      {set.isError && !asking && <p role="alert" className="text-xs font-medium text-alert-ink">{errorText(set.error)}</p>}

      {dialog}
    </div>
  )
}

/** The compact form: a button with the current status that opens a menu of the three. */
function StatusMenu({
  printer,
  current,
  busy,
  onChoose,
}: {
  printer: Pick<PublicPrinter, 'label'>
  current: MaintenanceStatus
  busy: boolean
  onChoose: (s: MaintenanceStatus) => void
}) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const now = OPTIONS.find((o) => o.status === current) ?? OPTIONS[0]
  const NowIcon = now.icon

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Status of ${printer.label}: ${now.label}. Change`}
        disabled={busy}
        onClick={() => setOpen(!open)}
        className="flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[0.8125rem] font-medium text-ink-2 ring-1 ring-inset ring-line-strong hover:bg-tint-1 hover:text-ink disabled:opacity-60"
      >
        <NowIcon size={15} />
        {now.label}
        <CaretDownIcon size={12} weight="bold" className="text-ink-3" />
      </button>
      {open && (
        <div role="menu" aria-label={`Set status of ${printer.label}`} className="glass glass-strong glass-blur absolute right-0 top-full z-30 mt-1.5 flex w-48 flex-col rounded-2xl p-1.5">
          {OPTIONS.map(({ status, label, icon: Icon }) => (
            <button
              key={status}
              type="button"
              role="menuitemradio"
              aria-checked={status === current}
              onClick={() => {
                setOpen(false)
                onChoose(status)
              }}
              className="flex h-9 items-center gap-2.5 rounded-xl px-2.5 text-left text-sm text-ink hover:bg-tint-1"
            >
              <Icon size={16} className="text-ink-2" />
              <span className="flex-1">{label}</span>
              {status === current && <CheckIcon size={14} weight="bold" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

