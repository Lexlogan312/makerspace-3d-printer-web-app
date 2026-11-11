import { CalendarPlusIcon, CheckCircleIcon, PaperPlaneTiltIcon } from '@phosphor-icons/react'
import { FunctionsHttpError } from '@supabase/supabase-js'
import { useState, type FormEvent } from 'react'
import { Button, Dialog, Field, TextArea, TextInput } from '../../components/ui'
import { localDay } from '../../lib/format'
import { supabase } from '../../lib/supabase'
import { checkRequest, EMAIL_DOMAIN, LIMITS, type FieldErrors, type ReservationRequest } from '../../../supabase/functions/request-reservation/request.ts'

type Form = Omit<ReservationRequest, 'printerId'>
const EMPTY: Form = { name: '', email: '', date: '', time: '', purpose: '', message: '', website: '' }

/**
 * "Request to reserve" in the printer details: a short form whose request is emailed to staff by
 * the request-reservation Edge Function (supabase/functions/). Staff reply to the student's email.
 */
export function RequestPrinter({ printerId, printer }: { printerId: string; printer: string }) {
  const [open, setOpen] = useState(false)
  return (
    <section aria-labelledby="sheet-request" className="flex flex-col gap-2.5">
      <h3 id="sheet-request" className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-3">Need this printer?</h3>
      <Button onClick={() => setOpen(true)} icon={<CalendarPlusIcon size={18} />} className="h-11 w-full">
        Request to reserve
      </Button>
      <RequestDialog open={open} printerId={printerId} printer={printer} onClose={() => setOpen(false)} />
    </section>
  )
}

/** The server's explanation of a failed request, or a general one. */
async function failureText(error: unknown): Promise<string> {
  if (error instanceof FunctionsHttpError) {
    const body = await error.context.json().catch(() => null)
    if (body && typeof body.error === 'string') return body.error
  }
  return "Your request couldn't be sent. Check your connection and try again."
}

function RequestDialog({ open, printerId, printer, onClose }: { open: boolean; printerId: string; printer: string; onClose: () => void }) {
  const [r, setR] = useState<Form>(EMPTY)
  const [touched, setTouched] = useState(false)
  const [sending, setSending] = useState(false)
  const [failure, setFailure] = useState<string | null>(null)
  const [sentTo, setSentTo] = useState<string | null>(null)
  const [wasOpen, setWasOpen] = useState(false)

  // Start fresh each time the dialog opens.
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) {
      setR(EMPTY)
      setTouched(false)
      setFailure(null)
      setSentTo(null)
    }
  }

  const set = (k: keyof Form) => (e: { target: { value: string } }) => setR({ ...r, [k]: e.target.value })
  const errors: FieldErrors = touched ? checkRequest({ ...r, printerId }, localDay()) : {}

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    setFailure(null)
    if (Object.keys(checkRequest({ ...r, printerId }, localDay())).length) return
    setSending(true)
    const { error } = await supabase.functions.invoke('request-reservation', { body: { ...r, printerId } })
    setSending(false)
    if (error) setFailure(await failureText(error))
    else setSentTo(r.email.trim())
  }

  if (sentTo) {
    return (
      <Dialog open={open} onClose={onClose} title="Request sent">
        <div className="flex flex-col gap-4">
          <p role="status" className="flex items-start gap-2.5 text-sm text-ink-2">
            <CheckCircleIcon size={20} weight="fill" className="shrink-0 text-open" />
            <span>
              Makerspace staff have your request for {printer} and will reply to{' '}
              <span className="font-medium text-ink [overflow-wrap:anywhere]">{sentTo}</span>.
            </span>
          </p>
          <div className="flex justify-end border-t border-line pt-4">
            <Button variant="primary" onClick={onClose}>Done</Button>
          </div>
        </div>
      </Dialog>
    )
  }

  return (
    <Dialog open={open} onClose={onClose} title={`Reserve ${printer}`}>
      <form onSubmit={(e) => void submit(e)} className="flex flex-col gap-4" noValidate>
        <p className="-mt-3 text-sm text-ink-2">Staff will get your request by email and reply to you.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Your name" error={errors.name}>
            {(p) => <TextInput {...p} value={r.name} onChange={set('name')} autoComplete="name" maxLength={LIMITS.name} autoFocus />}
          </Field>
          <Field label="ONU email" error={errors.email}>
            {(p) => (
              <TextInput
                {...p}
                type="email"
                value={r.email}
                onChange={set('email')}
                autoComplete="email"
                inputMode="email"
                maxLength={LIMITS.email}
                placeholder={`email@${EMAIL_DOMAIN}`}
              />
            )}
          </Field>
        </div>
        <div className="grid gap-4 sm:grid-cols-[11rem_minmax(0,1fr)]">
          <Field label="Date" error={errors.date}>
            {(p) => <TextInput {...p} type="date" value={r.date} onChange={set('date')} min={localDay()} />}
          </Field>
          <Field label="Time (optional)" error={errors.time}>
            {(p) => <TextInput {...p} value={r.time} onChange={set('time')} placeholder="2-5 PM" maxLength={LIMITS.time} />}
          </Field>
        </div>
        <Field label="Class or project (optional)" error={errors.purpose}>
          {(p) => <TextInput {...p} value={r.purpose} onChange={set('purpose')} placeholder="ENGR 4011 Capstone" maxLength={LIMITS.purpose} />}
        </Field>
        <Field label="Message (optional)" error={errors.message}>
          {(p) => <TextArea {...p} value={r.message} onChange={set('message')} rows={3} maxLength={LIMITS.message} placeholder="Anything staff should know" />}
        </Field>
        {/* Hidden from people; a bot that fills it in is ignored. */}
        <input type="text" name="website" value={r.website} onChange={set('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        {failure && <p role="alert" className="text-sm font-medium text-alert-ink">{failure}</p>}
        <div className="mt-1 flex justify-end gap-2 border-t border-line pt-4">
          <Button variant="quiet" onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="primary" loading={sending} icon={<PaperPlaneTiltIcon size={17} />}>Send request</Button>
        </div>
      </form>
    </Dialog>
  )
}
