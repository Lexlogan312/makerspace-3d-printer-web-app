import { useState } from 'react'
import { Swatch } from '../../components/Swatch'
import { Banner, Button, PageTitle, Select } from '../../components/ui'
import { JOBS_PAGE, useJobs, useStaffFleet, type JobFilters } from '../../data/staff'
import { filamentName } from '../../lib/filament'
import { errorInfo } from '../../lib/errors'
import { dateTime, duration } from '../../lib/format'
import { useNow } from '../../lib/hooks'
import { explain } from '../../lib/supabase'
import type { PrintJob } from '../../lib/types'

const OUTCOME: Record<string, { label: string; className: string }> = {
  finished: { label: 'Finished', className: 'text-ink' },
  failed: { label: 'Failed', className: 'font-medium text-alert-ink' },
  canceled: { label: 'Canceled', className: 'text-ink-2' },
  unknown: { label: 'Unknown', className: 'text-ink-3' },
}

function Outcome({ job }: { job: PrintJob }) {
  if (!job.ended_at) return <span className="font-medium text-busy-ink">Printing</span>
  const o = OUTCOME[job.outcome ?? 'unknown']
  // Why a failed print stopped, with Bambu's full explanation on hover.
  const why = job.outcome === 'failed' ? errorInfo(job.print_error) : null
  return (
    <span className={o.className}>
      {o.label}
      {why && (
        <span className="block text-xs font-normal text-ink-3" title={[why.code, why.details].filter(Boolean).join(': ')}>
          {why.label}
        </span>
      )}
    </span>
  )
}

export default function HistoryPage() {
  const now = useNow(30_000)
  const fleet = useStaffFleet()
  const [filters, setFilters] = useState<JobFilters>({ printerId: null, outcome: null })
  const [limit, setLimit] = useState(JOBS_PAGE)
  const jobs = useJobs(filters, limit)
  const rows = jobs.data ?? []

  const length = (j: PrintJob) => {
    const end = j.ended_at ? new Date(j.ended_at) : now
    return duration((end.getTime() - new Date(j.started_at).getTime()) / 60000)
  }

  return (
    <>
      <PageTitle title="Print history" />

      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex flex-col gap-1.5 text-sm font-medium sm:w-64">
          Printer
          <Select
            value={filters.printerId ?? ''}
            onChange={(e) => {
              setFilters({ ...filters, printerId: e.target.value || null })
              setLimit(JOBS_PAGE)
            }}
          >
            <option value="">All printers</option>
            {(fleet.data ?? []).map((p) => (
              <option key={p.id} value={p.id}>{p.label}</option>
            ))}
          </Select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium sm:w-52">
          Outcome
          <Select
            value={filters.outcome ?? ''}
            onChange={(e) => {
              setFilters({ ...filters, outcome: e.target.value || null })
              setLimit(JOBS_PAGE)
            }}
          >
            <option value="">Any outcome</option>
            <option value="in_progress">Printing now</option>
            <option value="finished">Finished</option>
            <option value="failed">Failed</option>
            <option value="canceled">Canceled</option>
            <option value="unknown">Unknown</option>
          </Select>
        </label>
      </div>

      {jobs.isError && !jobs.data && <Banner tone="error" title="Couldn't load the history">{explain(jobs.error as { message?: string })}</Banner>}
      {jobs.isPending && <div className="h-80 glass animate-pulse rounded-[var(--radius-tile)]" aria-hidden="true" />}

      {jobs.data && rows.length === 0 && (
        <div className="glass rounded-[var(--radius-tile)] p-6 text-ink-2">
          No prints match these filters yet.
        </div>
      )}

      {/* Phones: one card per print. */}
      {rows.length > 0 && (
        <ul className={`glass divide-y divide-line overflow-hidden rounded-[var(--radius-tile)] transition-opacity md:hidden ${jobs.isFetching && jobs.isPlaceholderData ? 'opacity-60' : ''}`}>
          {rows.map((j) => (
            <li key={j.id} className="flex flex-col gap-1.5 px-4 py-3 text-sm">
              <div className="flex items-baseline justify-between gap-3">
                <span className="min-w-0 truncate font-medium text-ink">{j.job_name ?? 'Unnamed'}</span>
                <span className="shrink-0 text-[0.8125rem]"><Outcome job={j} /></span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] text-ink-2">
                <span className="truncate">{j.printer_label}</span>
                <span className="tabular">{dateTime(new Date(j.started_at))}</span>
                <span className="tabular">{length(j)}</span>
                <span className="flex items-center gap-1.5">
                  <Swatch hex={j.filament_color} />
                  {filamentName(j.filament_color_name, j.filament_type) ?? 'Unknown'}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {rows.length > 0 && (
        <div className={`hidden overflow-x-auto glass md:block rounded-[var(--radius-tile)] transition-opacity ${jobs.isFetching && jobs.isPlaceholderData ? 'opacity-60' : ''}`}>
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-line bg-panel-2 text-xs text-ink-3">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">Started</th>
                <th scope="col" className="px-4 py-3 font-medium">Printer</th>
                <th scope="col" className="px-4 py-3 font-medium">Job</th>
                <th scope="col" className="px-4 py-3 font-medium">Length</th>
                <th scope="col" className="px-4 py-3 font-medium">Filament</th>
                <th scope="col" className="px-4 py-3 font-medium">Outcome</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((j) => (
                <tr key={j.id}>
                  <td className="tabular whitespace-nowrap px-4 py-2.5 text-ink-2">{dateTime(new Date(j.started_at))}</td>
                  <td className="max-w-[12rem] truncate px-4 py-2.5 text-ink" title={j.printer_label}>{j.printer_label}</td>
                  <td className="max-w-[16rem] truncate px-4 py-2.5 text-ink" title={j.job_name ?? ''}>{j.job_name ?? 'Unnamed'}</td>
                  <td className="tabular whitespace-nowrap px-4 py-2.5 text-ink-2">{length(j)}</td>
                  <td className="whitespace-nowrap px-4 py-2.5 text-ink-2">
                    <span className="flex items-center gap-2">
                      <Swatch hex={j.filament_color} />
                      {filamentName(j.filament_color_name, j.filament_type) ?? 'Unknown'}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-2.5"><Outcome job={j} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {rows.length >= limit && (
        <Button onClick={() => setLimit(limit + JOBS_PAGE)} loading={jobs.isFetching} className="w-fit">
          Show more
        </Button>
      )}
    </>
  )
}
