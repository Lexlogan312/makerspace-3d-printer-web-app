import { ArchiveIcon, ArrowCounterClockwiseIcon, EyeIcon, EyeSlashIcon, PencilSimpleIcon, PlusIcon, TrashIcon, WifiSlashIcon } from '@phosphor-icons/react'
import { useMemo, useState, type FormEvent } from 'react'
import { PrinterStatusControls } from '../../components/PrinterStatusControls'
import { StatusLine, TimeLeft } from '../../components/Status'
import { Swatch } from '../../components/Swatch'
import { Banner, Button, Dialog, Field, PageTitle, TextInput } from '../../components/ui'
import { useNow } from '../../data/fleet'
import { DemoWriteError, useAddPrinter, useDeletePrinter, useDiscovered, useHeartbeat, useSetPrinterStatus, useStaffFleet, useUpdatePrinter } from '../../data/staff'
import { ago, clock, plural } from '../../lib/format'
import { describe } from '../../lib/printers'
import { isWorking, look } from '../../lib/phase'
import { explain } from '../../lib/supabase'
import type { DiscoveredPrinter, StaffPrinter } from '../../lib/types'

/** In service or reserved: either way the relay keeps it connected. */
const inUse = (p: StaffPrinter) => p.maintenance_status === 'operational' || p.maintenance_status === 'reserved'

const errorText = (e: unknown) => (e instanceof DemoWriteError ? e.message : explain(e as { message?: string; code?: string }))

/* ---------- Relay health ---------- */

function RelayHealth({ printers, now }: { printers: StaffPrinter[]; now: Date }) {
  const hb = useHeartbeat()
  const active = printers.filter((p) => p.maintenance_status !== 'offline_permanent')
  // Connected = reporting fresh data (checked as if in service, since Reserved changes the phase shown).
  const connected = active.filter((p) => inUse(p) && describe({ ...p, maintenance_status: 'operational' }, now).phase !== 'offline').length
  const operational = active.filter(inUse).length
  const last = hb.data ? new Date(hb.data.ts) : null
  const stale = !last || now.getTime() - last.getTime() > 3 * 60_000

  if (hb.isPending) return null
  if (stale) {
    return (
      <Banner tone="error" title={last ? `The relay hasn't reported since ${clock(last, now)}` : "The relay hasn't reported yet"}>
        The Raspberry Pi in the makerspace may be off, offline, or its service stopped. Student status won't update until
        it's back. Check that the Pi has power and network, then restart it if needed.
      </Banner>
    )
  }
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 glass rounded-[var(--radius-tile)] px-4 py-3 text-sm">
      <span className="flex items-center gap-2 font-medium text-ink">
        <span className="size-2 rounded-full bg-open live-pulse" aria-hidden="true" />
        Relay running
      </span>
      <span className="text-ink-2">Last report {ago(last!, now)}</span>
      <span className="text-ink-2">
        <span className="tabular font-medium text-ink">{connected}</span> of {operational} printers connected
      </span>
      {hb.data?.max_push_latency_ms != null && (
        <span className="text-ink-2">
          Slowest update this minute <span className="tabular font-medium text-ink">{(hb.data.max_push_latency_ms / 1000).toFixed(1)} s</span>
        </span>
      )}
    </div>
  )
}

/* ---------- Add / edit ---------- */

/** A printer's fixed details as one compact strip of labeled cells (2x2 on phones). */
function DetailStrip({ items }: { items: [label: string, value: string, mono?: boolean][] }) {
  return (
    <dl className="-mt-1 grid grid-cols-2 gap-x-4 gap-y-2 rounded-xl bg-panel-2 px-3.5 py-2.5 ring-1 ring-inset ring-line sm:flex sm:justify-between">
      {items.map(([label, value, mono = true]) => (
        <div key={label} className="flex min-w-0 flex-col gap-0.5">
          <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-ink-3">{label}</dt>
          <dd className={`truncate text-[0.8125rem] text-ink ${mono ? 'font-mono' : ''}`} title={value}>
            {value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

function AddPrinterDialog({ open, onClose, prefill }: { open: boolean; onClose: () => void; prefill: DiscoveredPrinter | null }) {
  const add = useAddPrinter()
  const [serial, setSerial] = useState('')
  const [label, setLabel] = useState('')
  const [code, setCode] = useState('')
  const [touched, setTouched] = useState(false)
  const [lastPrefill, setLastPrefill] = useState<DiscoveredPrinter | null>(null)

  // Fill the serial from a discovered printer each time the dialog opens for one.
  if (open && prefill !== lastPrefill) {
    setLastPrefill(prefill)
    setSerial(prefill?.serial ?? '')
    setLabel('')
    setCode('')
    setTouched(false)
    add.reset()
  }

  const serialError = touched && !/^[0-9A-Z]{10,20}$/i.test(serial.trim()) ? 'Enter the full serial number (letters and digits).' : null
  const labelError = touched && !label.trim() ? 'Enter the name on its label.' : null
  const codeError = touched && !/^[0-9a-zA-Z]{8}$/.test(code.trim()) ? 'It\u2019s 8 characters.' : null

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (!/^[0-9A-Z]{10,20}$/i.test(serial.trim()) || !label.trim() || !/^[0-9a-zA-Z]{8}$/.test(code.trim())) return
    add.mutate({ serial: serial.trim().toUpperCase(), label, access_code: code }, { onSuccess: onClose })
  }

  return (
    <Dialog open={open} onClose={onClose} title="Add a printer">
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        {prefill && (
          <>
            <p className="-mt-3 text-sm text-ink-2">Found on the printer network.</p>
            <DetailStrip
              items={[
                ['Model', prefill.model ? `Bambu Lab ${prefill.model}` : 'Unknown', false],
                ['Network name', prefill.dev_name ?? 'Unknown'],
                ['IP address', prefill.ip ?? 'Unknown'],
                ['Firmware', prefill.firmware_version ?? 'Unknown'],
              ]}
            />
          </>
        )}
        <Field label="Serial number" hint={prefill ? undefined : 'On the back of the printer.'} error={serialError}>
          {(p) => <TextInput {...p} value={serial} onChange={(e) => setSerial(e.target.value)} autoCapitalize="characters" spellCheck={false} className="font-mono" />}
        </Field>
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_11rem]">
          <Field label="Name" hint="As on the printer's label." error={labelError}>
            {(p) => <TextInput {...p} value={label} onChange={(e) => setLabel(e.target.value)} maxLength={60} />}
          </Field>
          <Field label="Access code" hint="Settings > WLAN." error={codeError}>
            {(p) => <TextInput {...p} value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false} autoComplete="off" className="font-mono" />}
          </Field>
        </div>
        {add.isError && <p role="alert" className="text-sm font-medium text-alert-ink">{errorText(add.error)}</p>}
        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4">
          <p className="text-[0.8125rem] text-ink-3">The relay connects within about 30 seconds.</p>
          <div className="ml-auto flex gap-2">
            <Button variant="quiet" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="primary" loading={add.isPending}>Add printer</Button>
          </div>
        </div>
      </form>
    </Dialog>
  )
}

function EditPrinterDialog({ printer, onClose }: { printer: StaffPrinter | null; onClose: () => void }) {
  const update = useUpdatePrinter()
  const del = useDeletePrinter()
  const retire = useSetPrinterStatus()
  const [state, setState] = useState<{ for: string | null; label: string; code: string }>({ for: null, label: '', code: '' })
  const [showCode, setShowCode] = useState(false)
  // The footer: the form's own buttons, or a short confirmation for Retire or Delete.
  const [confirm, setConfirm] = useState<'none' | 'retire' | 'delete'>('none')
  const [confirmDelete, setConfirmDelete] = useState('')

  if (printer && state.for !== printer.id) {
    setState({ for: printer.id, label: printer.label, code: printer.connection?.access_code ?? '' })
    setShowCode(false)
    setConfirm('none')
    setConfirmDelete('')
    update.reset()
    del.reset()
    retire.reset()
  }

  const labelError = !state.label.trim() ? 'The name can’t be empty.' : null
  const codeError = state.code && !/^[0-9a-zA-Z]{8}$/.test(state.code.trim()) ? 'The access code is 8 characters.' : null
  const retired = printer?.maintenance_status === 'offline_permanent'
  const failure = update.error ?? retire.error ?? del.error

  const save = (e: FormEvent) => {
    e.preventDefault()
    if (!printer || labelError || codeError) return
    update.mutate(
      {
        id: printer.id,
        label: state.label,
        access_code: state.code !== (printer.connection?.access_code ?? '') ? state.code : undefined,
      },
      { onSuccess: onClose },
    )
  }

  return (
    <Dialog open={Boolean(printer)} onClose={onClose} title={printer ? `Edit ${printer.label}` : 'Edit printer'}>
      {printer && (
        <form onSubmit={save} className="flex flex-col gap-4" noValidate>

          <DetailStrip
            items={[
              ['Model', `Bambu Lab ${printer.model}`, false],
              ['Serial', printer.serial],
              ['IP address', printer.connection?.host ?? 'Not seen yet'],
              ['Firmware', printer.firmware_version ?? 'Unknown'],
            ]}
          />

          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_11rem]">
            <Field label="Name" hint="As on the printer's label." error={labelError}>
              {(p) => <TextInput {...p} value={state.label} onChange={(e) => setState({ ...state, label: e.target.value })} maxLength={60} />}
            </Field>
            <Field label="Access code" hint="Only if it changed." error={codeError}>
              {(p) => (
                <div className="relative">
                  <TextInput
                    {...p}
                    type={showCode ? 'text' : 'password'}
                    value={state.code}
                    onChange={(e) => setState({ ...state, code: e.target.value })}
                    autoComplete="off"
                    spellCheck={false}
                    className="pr-11 font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCode(!showCode)}
                    aria-label={showCode ? 'Hide access code' : 'Show access code'}
                    className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-ink-3 hover:text-ink"
                  >
                    {showCode ? <EyeSlashIcon size={18} /> : <EyeIcon size={18} />}
                  </button>
                </div>
              )}
            </Field>
          </div>

          {failure && <p role="alert" className="text-sm font-medium text-alert-ink">{errorText(failure)}</p>}

          <div className="mt-1 border-t border-line pt-4">
            {confirm === 'none' && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-1">
                  {retired ? (
                    <Button
                      variant="quiet"
                      icon={<ArrowCounterClockwiseIcon size={16} />}
                      loading={retire.isPending}
                      onClick={() => retire.mutate({ id: printer.id, status: 'operational' }, { onSuccess: onClose })}
                      title="Show it to students and reconnect it"
                    >
                      Return to service
                    </Button>
                  ) : (
                    <Button variant="quiet" icon={<ArchiveIcon size={16} />} onClick={() => setConfirm('retire')}>
                      Retire
                    </Button>
                  )}
                  <Button variant="quiet" icon={<TrashIcon size={16} />} onClick={() => setConfirm('delete')} className="text-alert-ink!">
                    Delete
                  </Button>
                </div>
                <div className="ml-auto flex gap-2">
                  <Button variant="quiet" onClick={onClose}>Cancel</Button>
                  <Button type="submit" variant="primary" loading={update.isPending}>Save</Button>
                </div>
              </div>
            )}

            {confirm === 'retire' && (
              <div className="flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-2">
                  <strong className="font-semibold text-ink">Retire {printer.label}?</strong> It's hidden from students and
                  disconnected. Its print history is kept, and you can return it to service later.
                </p>
                <div className="flex justify-end gap-2">
                  <Button variant="quiet" onClick={() => setConfirm('none')}>Back</Button>
                  <Button
                    variant="primary"
                    icon={<ArchiveIcon size={16} />}
                    loading={retire.isPending}
                    onClick={() => retire.mutate({ id: printer.id, status: 'offline_permanent' }, { onSuccess: onClose })}
                  >
                    Retire printer
                  </Button>
                </div>
              </div>
            )}

            {confirm === 'delete' && (
              <div className="flex flex-col gap-3">
                <p className="text-sm leading-relaxed text-ink-2">
                  <strong className="font-semibold text-ink">Delete {printer.label} for good?</strong> Its status and event
                  history are erased; past print jobs stay in the totals. To keep its history, retire it instead.
                </p>
                <Field label={`Type “${printer.label}” to confirm`}>
                  {(p) => <TextInput {...p} value={confirmDelete} onChange={(e) => setConfirmDelete(e.target.value)} autoComplete="off" autoFocus />}
                </Field>
                <div className="flex justify-end gap-2">
                  <Button variant="quiet" onClick={() => { setConfirm('none'); setConfirmDelete('') }}>Back</Button>
                  <Button
                    variant="danger"
                    icon={<TrashIcon size={16} />}
                    disabled={confirmDelete !== printer.label}
                    loading={del.isPending}
                    onClick={() => del.mutate(printer.id, { onSuccess: onClose })}
                  >
                    Delete printer
                  </Button>
                </div>
              </div>
            )}
          </div>
        </form>
      )}
    </Dialog>
  )
}

/* ---------- Page ---------- */

/** State and time left, with the one-line detail; a connection problem shows here in red. */
function StatusCell({ p, now }: { p: StaffPrinter; now: Date }) {
  const v = describe(p, now)
  const l = look(v, now)
  const problem = p.maintenance_status !== 'offline_permanent' ? p.connection?.last_error : null
  return (
    <span className="flex min-w-0 flex-col items-start gap-1">
      <span className="flex items-center gap-2">
        <StatusLine phase={v.phase} label={p.maintenance_status === 'offline_permanent' ? 'Retired' : l.label} />
        {isWorking(v) && l.minutesLeft != null && <TimeLeft minutes={l.minutesLeft} className="text-base" />}
      </span>
      {problem ? (
        <span className="flex items-start gap-1.5 text-[0.8125rem] font-medium leading-snug text-alert-ink">
          <WifiSlashIcon size={15} className="mt-0.5 shrink-0" />
          {problem}
        </span>
      ) : (
        l.detail && <span className="block max-w-full truncate text-[0.8125rem] text-ink-3">{l.detail}</span>
      )}
    </span>
  )
}

function JobCell({ p, now }: { p: StaffPrinter; now: Date }) {
  if (!p.current_job?.job_name) return <span className="text-sm text-ink-3">–</span>
  return (
    <span className="block min-w-0">
      <span className="block truncate text-sm text-ink" title={p.current_job.job_name}>{p.current_job.job_name}</span>
      <span className="block text-xs text-ink-3">started {ago(new Date(p.current_job.started_at), now)}</span>
    </span>
  )
}

function FilamentCell({ p }: { p: StaffPrinter }) {
  const text = [p.filament_color_name, p.filament_type].filter(Boolean).join(' ') || 'Unknown'
  return (
    <span className="flex min-w-0 items-center gap-2 text-sm text-ink-2" title={text}>
      <Swatch hex={p.filament_color} />
      <span className="truncate">{text}</span>
    </span>
  )
}

/** The row's actions: the status menu (not for retired printers) and Edit. */
function RowActions({ p, onEdit }: { p: StaffPrinter; onEdit: () => void }) {
  return (
    <span className="flex items-center justify-end gap-1">
      {p.maintenance_status !== 'offline_permanent' && <PrinterStatusControls printer={p} compact />}
      <Button variant="quiet" className="w-9 px-0!" onClick={onEdit} icon={<PencilSimpleIcon size={16} />} aria-label={`Edit ${p.label}`} title="Edit" />
    </span>
  )
}

export default function FleetPage() {
  const now = useNow(10_000)
  const fleet = useStaffFleet()
  const discovered = useDiscovered()
  const [editing, setEditing] = useState<StaffPrinter | null>(null)
  const [adding, setAdding] = useState<{ prefill: DiscoveredPrinter | null } | null>(null)
  const [showRetired, setShowRetired] = useState(false)

  const printers = useMemo(() => fleet.data ?? [], [fleet.data])
  const visible = useMemo(
    () => printers.filter((p) => showRetired || p.maintenance_status !== 'offline_permanent'),
    [printers, showRetired],
  )
  const retiredCount = printers.filter((p) => p.maintenance_status === 'offline_permanent').length
  const problems = printers.filter((p) => inUse(p) && p.connection?.last_error).length
  const recentDiscovered = (discovered.data ?? []).filter((d) => now.getTime() - new Date(d.last_seen).getTime() < 15 * 60_000)

  return (
    <>
      <PageTitle title="Printers">
        <Button variant="primary" icon={<PlusIcon size={16} weight="bold" />} onClick={() => setAdding({ prefill: null })}>
          Add printer
        </Button>
      </PageTitle>

      {fleet.data && <RelayHealth printers={printers} now={now} />}

      {recentDiscovered.map((d) => (
        <Banner
          key={d.serial}
          tone="info"
          title={`New printer on the network: ${d.dev_name ?? d.serial}`}
          action={<Button variant="primary" onClick={() => setAdding({ prefill: d })}>Add it</Button>}
        >
          {d.model ?? 'Printer'} <span className="font-mono">{d.serial}</span> at <span className="font-mono">{d.ip}</span>, seen {ago(new Date(d.last_seen), now)}.
        </Banner>
      ))}

      {fleet.isError && !fleet.data && (
        <Banner tone="error" title="Couldn't load the printers" action={<Button onClick={() => void fleet.refetch()}>Try again</Button>}>
          {explain(fleet.error as { message?: string })}
        </Banner>
      )}

      {fleet.data && (
        <section aria-labelledby="fleet-heading" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="fleet-heading" className="text-sm text-ink-2">
              {plural(printers.length - retiredCount, 'printer')} in use
              {problems > 0 && <span className="font-medium text-alert-ink">, {plural(problems, 'connection problem')}</span>}
            </h2>
            {retiredCount > 0 && (
              <label className="flex items-center gap-2 text-sm text-ink-2">
                <input type="checkbox" checked={showRetired} onChange={(e) => setShowRetired(e.target.checked)} className="size-4 accent-[var(--ink)]" />
                Show {plural(retiredCount, 'retired printer')}
              </label>
            )}
          </div>

          {/* Phones: one card per printer. */}
          <ul className="grid gap-2.5 md:grid-cols-2 md:gap-3 lg:hidden">
            {visible.map((p) => (
              <li key={p.id} className={`flex flex-col gap-3 glass rounded-[var(--radius-tile)] p-4 ${p.maintenance_status === 'offline_permanent' ? 'opacity-60' : ''}`}>
                <div className="flex items-start justify-between gap-3">
                  <span className="min-w-0">
                    <span className="block font-semibold leading-tight [overflow-wrap:anywhere]">{p.label}</span>
                    <span className="block font-mono text-xs text-ink-3">{p.connection?.host ?? 'No IP yet'}</span>
                  </span>
                  <RowActions p={p} onEdit={() => setEditing(p)} />
                </div>
                <StatusCell p={p} now={now} />
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-hair pt-3">
                  <FilamentCell p={p} />
                  {p.current_job?.job_name && <span className="min-w-0 truncate text-[0.8125rem] text-ink-2">{p.current_job.job_name}</span>}
                </div>
              </li>
            ))}
          </ul>

          {/* Wide screens: a table. */}
          <div className="hidden glass rounded-[var(--radius-tile)] lg:block">
            <table className="w-full table-fixed text-left">
              <colgroup>
                <col className="w-[26%]" />
                <col className="w-[30%]" />
                <col className="w-[24%]" />
                <col className="w-[20%]" />
                <col className="w-[13.5rem]" />
              </colgroup>
              <thead className="border-b border-line text-xs font-medium text-ink-3">
                <tr>
                  <th scope="col" className="px-5 py-3 font-medium">Printer</th>
                  <th scope="col" className="px-4 py-3 font-medium">Status</th>
                  <th scope="col" className="px-4 py-3 font-medium">Current job</th>
                  <th scope="col" className="px-4 py-3 font-medium">Filament</th>
                  <th scope="col" className="px-5 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {visible.map((p) => (
                  <tr key={p.id} className={`transition-colors hover:bg-tint-1 ${p.maintenance_status === 'offline_permanent' ? 'opacity-60' : ''}`}>
                    <th scope="row" className="px-5 py-3.5 align-top font-normal">
                      <span className="block truncate font-semibold text-ink" title={p.label}>{p.label}</span>
                      <span className="block truncate font-mono text-xs text-ink-3" title={`Bambu Lab ${p.model} · firmware ${p.firmware_version ?? 'unknown'}`}>
                        {p.connection?.host ?? 'No IP yet'} · {p.serial}
                      </span>
                    </th>
                    <td className="px-4 py-3.5 align-top"><StatusCell p={p} now={now} /></td>
                    <td className="px-4 py-3.5 align-top"><JobCell p={p} now={now} /></td>
                    <td className="px-4 py-3.5 align-top"><FilamentCell p={p} /></td>
                    <td className="px-5 py-2.5 align-top"><RowActions p={p} onEdit={() => setEditing(p)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {fleet.isPending && (
        <div className="h-64 glass animate-pulse rounded-[var(--radius-tile)]" aria-hidden="true" />
      )}

      <AddPrinterDialog open={adding !== null} prefill={adding?.prefill ?? null} onClose={() => setAdding(null)} />
      <EditPrinterDialog printer={editing} onClose={() => setEditing(null)} />
    </>
  )
}
