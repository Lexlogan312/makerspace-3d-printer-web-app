import { CalendarPlusIcon, CheckIcon, CopyIcon, EnvelopeSimpleIcon } from '@phosphor-icons/react'
import { useEffect, useState, type FormEvent } from 'react'
import { Button, Dialog, Field, TextArea, TextInput } from '../../components/ui'
import { env } from '../../lib/env'

type Request = { name: string; date: string; time: string; purpose: string; message: string }
const EMPTY: Request = { name: '', date: '', time: '', purpose: '', message: '' }

/** "2026-11-06" as "Thursday, November 6" (read as a local date, not UTC midnight). */
function longDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

function requestEmail(printer: string, r: Request) {
  const name = r.name.trim()
  return {
    subject: `3D Printer Reservation Request: ${printer}`,
    body: [
      'Hi,',
      '',
      `I'd like to reserve the ${printer} 3D printer.`,
      '',
      `When: ${longDate(r.date)}${r.time.trim() ? `, ${r.time.trim()}` : ''}`,
      ...(r.purpose.trim() ? [`For: ${r.purpose.trim()}`] : []),
      ...(r.message.trim() ? ['', r.message.trim()] : []),
      '',
      'Thanks,',
      name,
      '',
    ].join('\n'),
  }
}

/**
 * "Request to reserve" in the printer details: a short form that writes the request, then opens
 * the student's email app with it addressed to staff. Lab computers often have no email app, so
 * the address and message can also be copied into webmail. Hidden unless VITE_RESERVATION_EMAIL
 * is set.
 */
export function RequestPrinter({ printer }: { printer: string }) {
  const [open, setOpen] = useState(false)
  if (!env.reservationEmail) return null

  return (
    <section aria-labelledby="sheet-request" className="flex flex-col gap-2.5">
      <h3 id="sheet-request" className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-3">Need this printer?</h3>
      <Button onClick={() => setOpen(true)} icon={<CalendarPlusIcon size={18} />} className="h-11 w-full">
        Request to reserve
      </Button>
      <RequestDialog open={open} printer={printer} to={env.reservationEmail} onClose={() => setOpen(false)} />
    </section>
  )
}

function RequestDialog({ open, printer, to, onClose }: { open: boolean; printer: string; to: string; onClose: () => void }) {
  const [r, setR] = useState<Request>(EMPTY)
  const [touched, setTouched] = useState(false)
  // After "Open email": the footer says what happened and offers the copy fallback.
  const [sent, setSent] = useState(false)
  const [wasOpen, setWasOpen] = useState(false)

  // Start fresh each time the dialog opens.
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) {
      setR(EMPTY)
      setTouched(false)
      setSent(false)
    }
  }

  const set = (k: keyof Request) => (e: { target: { value: string } }) => setR({ ...r, [k]: e.target.value })
  const nameError = touched && !r.name.trim() ? 'Enter your name.' : null
  const dateError = touched && !r.date ? 'Pick a date.' : null
  const { subject, body } = requestEmail(printer, r)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (!r.name.trim() || !r.date) return
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <Dialog open={open} onClose={onClose} title={`Reserve ${printer}`}>
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <p className="-mt-3 text-sm text-ink-2">Staff will get your request by email and reply to you.</p>
        <Field label="Your name" error={nameError}>
          {(p) => <TextInput {...p} value={r.name} onChange={set('name')} autoComplete="name" maxLength={80} autoFocus />}
        </Field>
        <div className="grid gap-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
          <Field label="Date" error={dateError}>
            {(p) => <TextInput {...p} type="date" value={r.date} onChange={set('date')} min={today()} />}
          </Field>
          <Field label="Time (optional)">
            {(p) => <TextInput {...p} value={r.time} onChange={set('time')} placeholder="2–5 PM" maxLength={40} />}
          </Field>
        </div>
        <Field label="Class or project (optional)">
          {(p) => <TextInput {...p} value={r.purpose} onChange={set('purpose')} placeholder="ENGR 4011 Capstone" maxLength={100} />}
        </Field>
        <Field label="Message (optional)">
          {(p) => <TextArea {...p} value={r.message} onChange={set('message')} rows={3} maxLength={1000} placeholder="Anything staff should know" />}
        </Field>

        <div className="mt-1 border-t border-line pt-4">
          {sent ? (
            <div className="flex flex-col gap-3">
              <p role="status" className="text-sm text-ink-2">
                Email app didn't open? Copy the message and send it to{' '}
                <span className="select-all whitespace-nowrap font-medium text-ink">{to}</span>.
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  <CopyButton label="Copy address" text={to} />
                  <CopyButton label="Copy message" text={`${subject}\n\n${body}`} />
                </div>
                <Button variant="primary" onClick={onClose}>Done</Button>
              </div>
            </div>
          ) : (
            <div className="flex justify-end gap-2">
              <Button variant="quiet" onClick={onClose}>Cancel</Button>
              <Button type="submit" variant="primary" icon={<EnvelopeSimpleIcon size={17} />}>Open email</Button>
            </div>
          )}
        </div>
      </form>
    </Dialog>
  )
}

function today() {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function CopyButton({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(t)
  }, [copied])

  return (
    <button
      type="button"
      onClick={() => void navigator.clipboard?.writeText(text).then(() => setCopied(true), () => {})}
      className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-medium text-ink-2 ring-1 ring-inset ring-line-strong transition-colors hover:bg-tint-1 hover:text-ink"
    >
      {copied ? <CheckIcon size={14} weight="bold" /> : <CopyIcon size={14} />}
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  )
}
