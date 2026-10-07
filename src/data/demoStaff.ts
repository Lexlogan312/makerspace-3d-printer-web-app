/**
 * SYNTHETIC staff-area data for demo mode. Made-up but plausible, so the staff screens can be
 * shown and practised on without touching the real database. Never used outside demo mode.
 */
import type { DiscoveredPrinter, Heartbeat, JobOutcome, PrintJob, StaffPrinter } from '../lib/types'
import { FILAMENT_COLORS } from '../lib/filament'
import { demoFleet } from './demo'
import type { AnalyticsData, JobFilters } from './staff'

// Small deterministic random generator, so the demo looks the same on every load.
function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 2 ** 32
  }
}

export function staffFleet(): StaffPrinter[] {
  return demoFleet().map((p, i) => ({
    ...p,
    serial: `03900D5C25${String(10000 + i * 731).slice(-5)}`,
    firmware_version: '01.08.00.00',
    created_at: '2026-10-03T19:00:00Z',
    updated_at: '2026-10-05T14:00:00Z',
    connection: {
      host: p.status?.is_online ? `10.42.0.${100 + i}` : `10.42.0.${100 + i}`,
      access_code: '00000000',
      last_error: p.status?.is_online ? null : "Not seen on the network. Check that it's powered on and joined to the printer hotspot.",
    },
    current_job:
      p.status && ['RUNNING', 'PREPARE', 'PAUSE'].includes(p.status.gcode_state ?? '')
        ? { job_name: ['bracket_v3.gcode.3mf', 'gear housing.gcode.3mf', 'Benchy.gcode.3mf', 'phone stand.gcode.3mf'][i % 4], started_at: new Date(Date.now() - (30 + i * 9) * 60000).toISOString() }
        : null,
  }))
}

export function discovered(): DiscoveredPrinter[] {
  return [
    { serial: '03900D5C2519908', ip: '10.42.0.131', model: 'A1', dev_name: '3DP-039-908', firmware_version: '01.08.00.00', last_seen: new Date(Date.now() - 12000).toISOString() },
  ]
}

export function heartbeat(): Heartbeat {
  return { ts: new Date(Date.now() - 18000).toISOString(), printers_online: 19, max_push_latency_ms: 2140 }
}

export function jobs(filters: JobFilters, limit: number): PrintJob[] {
  const fleet = demoFleet()
  const r = rng(7)
  const names = ['bracket_v3', 'gear housing', 'Benchy', 'phone stand', 'cable clip x12', 'robot arm joint', 'keychain', 'lamp shade', 'test cube', 'drone frame']
  const colors = Object.entries(FILAMENT_COLORS).slice(0, 8)
  const out: PrintJob[] = []
  let t = Date.now() - 20 * 60000
  for (let i = 0; i < 160; i++) {
    const p = fleet[Math.floor(r() * fleet.length)]
    const len = 20 + Math.floor(r() * 240)
    const roll = r()
    const outcome: JobOutcome | null = i < 6 ? null : roll < 0.8 ? 'finished' : roll < 0.9 ? 'cancelled' : roll < 0.97 ? 'failed' : 'unknown'
    const [cname, chex] = colors[Math.floor(r() * colors.length)]
    out.push({
      id: `demo-job-${i}`,
      printer_id: p.id,
      printer_label: p.label,
      job_name: `${names[Math.floor(r() * names.length)]}.gcode.3mf`,
      started_at: new Date(t - len * 60000).toISOString(),
      ended_at: outcome ? new Date(t).toISOString() : null,
      outcome,
      filament_type: 'PLA',
      filament_color: chex,
      filament_color_name: cname,
      print_error: outcome === 'failed' ? 0x0500c010 : outcome === 'cancelled' ? 0x0300400c : 0,
    })
    t -= (15 + r() * 70) * 60000
  }
  return out
    .filter((j) => !filters.printerId || j.printer_id === filters.printerId)
    .filter((j) => !filters.outcome || (filters.outcome === 'in_progress' ? j.ended_at == null : j.outcome === filters.outcome))
    .slice(0, limit)
}

export function analytics(days: string[]): AnalyticsData {
  const r = rng(days.length * 31)
  const labels = demoFleet().map((p) => p.label)
  const colorNames = ['Black', 'White', 'Grey', 'Sky Blue', 'Orange', 'Sea Green', 'Red', 'Purple']
  const out: AnalyticsData = { days, uptime: [], fleet: [], perPrinter: [], busy: [], jobs: [], filament: [], reliability: [] }

  days.forEach((day, di) => {
    const date = new Date(`${day}T12:00:00`)
    const weekday = ((date.getDay() + 6) % 7) + 1 // ISO: 1 = Monday
    const weekend = weekday >= 6
    const isToday = di === days.length - 1
    const minutesTotal = isToday ? new Date().getHours() * 60 + new Date().getMinutes() : 1440
    const down = r() < 0.12 ? Math.floor(20 + r() * 90) : Math.floor(r() * 4)
    const up = Math.max(0, minutesTotal - down)
    out.uptime.push({ day, minutes_up: up, minutes_total: minutesTotal, uptime_percent: minutesTotal ? (up / minutesTotal) * 100 : 100, max_latency_ms: Math.round(1800 + r() * 3200), p95_latency_ms: Math.round(1300 + r() * 1500) })

    let dayHours = 0
    for (let h = 0; h < 24; h++) {
      const peak = Math.exp(-((h - 15) ** 2) / 18) * (weekend ? 6 : 14) + Math.exp(-((h - 21) ** 2) / 10) * (weekend ? 4 : 7)
      const busy = Math.max(0, Math.min(20, peak * (0.75 + r() * 0.5)))
      dayHours += busy
      out.busy.push({ day, weekday, hour: h, busy_printers: Math.round(busy * 100) / 100 })
    }
    out.fleet.push({ day, printing_hours: Math.round(dayHours * 100) / 100, printer_count: 20, utilization_percent: (dayHours / (24 * 20)) * 100 })

    labels.forEach((label, li) => {
      const share = (0.6 + ((li * 37) % 10) / 10) * (dayHours / 20)
      out.perPrinter.push({ day, printer_id: `demo-${li}`, printer_label: label, printing_hours: Math.round(share * (0.7 + r() * 0.6) * 100) / 100 })
      const started = Math.floor(r() * (weekend ? 2 : 4))
      const failed = r() < 0.08 ? 1 : 0
      const cancelled = r() < 0.12 ? 1 : 0
      out.jobs.push({ day, printer_label: label, jobs_started: started + failed + cancelled, finished: started, failed, cancelled, unknown: 0, in_progress: 0, avg_finished_minutes: started ? Math.round(45 + r() * 120) : null })
      const offline = li === 10 ? 3 + r() * 6 : r() < 0.05 ? r() * 2 : 0
      if (offline || failed) out.reliability.push({ day, printer_label: label, offline_hours: Math.round(offline * 100) / 100, errors: failed })
    })

    colorNames.forEach((name, ci) => {
      const weight = [5, 4, 2.5, 1.6, 1.5, 1, 0.9, 0.6][ci]
      const jobs = Math.round(weight * (weekend ? 0.6 : 1.4) * (0.6 + r()))
      if (jobs) out.filament.push({ day, filament_type: 'PLA', color_name: name, jobs, printing_hours: Math.round(jobs * (1 + r() * 1.5) * 100) / 100 })
    })
  })
  return out
}
