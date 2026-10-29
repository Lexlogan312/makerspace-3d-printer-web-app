import type { PublicPrinter } from '../lib/types'

/**
 * SYNTHETIC demo fleet: the makerspace's real printer names with made-up states.
 * Shown only with ?demo in the URL (or when no Supabase keys are configured), always under a
 * "Demo data" banner. Useful for presentations, staff training and development.
 */
const NAMES = [
  'Bill Printin', 'Crafting Table', 'Crunchwrap Supreme', 'Dr. Philament', 'ENDER DRAGON',
  'ENDER MAN', 'Flint Lockwood', 'Fred Printstone', 'I ATE 9 >:)', 'Le Printer James',
  'Mountain Dew Baja Blast tm', 'Peter Griffin', 'Phil A. Ment', 'President John F Kenedy',
  'Printcess', 'Printer the Destroyer', 'Printney Spears', 'Printosaurus Rex', 'Prints Charming',
  'Printy McPrintface',
]

const COLORS: [string, string][] = [
  ['Black', '#000000'], ['White', '#FFFFFF'], ['Gray', '#8F949B'], ['Sky Blue', '#32D0EC'],
  ['Orange', '#FD7C18'], ['Sea Green', '#08B690'], ['Red', '#EA140E'], ['Purple', '#603BA0'],
]

type Plan = { state: string; remaining?: number; total?: number; online?: boolean; maintenance?: boolean; reserved?: string; error?: number }

// A believable spread: some open, most printing, a couple finished, one offline, one out of service,
// one reserved for a class.
const PLANS: Plan[] = [
  { state: 'IDLE' }, { state: 'RUNNING', remaining: 23, total: 95 }, { state: 'RUNNING', remaining: 104, total: 240 },
  { state: 'FINISH' }, { state: 'RUNNING', remaining: 8, total: 61 }, { state: 'IDLE' },
  { state: 'RUNNING', remaining: 47, total: 130 }, { state: 'PREPARE', remaining: 72, total: 72 },
  { state: 'IDLE' }, { state: 'RUNNING', remaining: 215, total: 380 }, { state: 'IDLE', online: false },
  { state: 'RUNNING', remaining: 34, total: 88 }, { state: 'FAILED', error: 0x0300400c }, { state: 'IDLE', maintenance: true },
  { state: 'RUNNING', remaining: 156, total: 210 }, { state: 'IDLE', reserved: 'ENGR 1050, Tue/Thu' }, { state: 'PAUSE', remaining: 41, total: 120 },
  { state: 'RUNNING', remaining: 12, total: 45 }, { state: 'FINISH' }, { state: 'RUNNING', remaining: 66, total: 150 },
]

const DEMO_FILES = ['bracket_v3.gcode.3mf', 'gear housing.gcode.3mf', 'Benchy.gcode.3mf', 'phone stand.gcode.3mf', 'cable clip x6.gcode.3mf']

const startedAt = Date.now()

export function demoFleet(now = Date.now()): PublicPrinter[] {
  const elapsedMin = (now - startedAt) / 60000
  return NAMES.map((label, i) => {
    const plan = PLANS[i]
    const [colorName, colorHex] = COLORS[(i * 3) % COLORS.length]
    let state = plan.state
    let remaining = plan.remaining ?? null
    // Prints count down while the page is open, and finish when they reach zero.
    if (remaining != null && state === 'RUNNING') {
      remaining = Math.max(0, remaining - elapsedMin)
      if (remaining === 0) state = 'FINISH'
    }
    const percent =
      plan.total && remaining != null && state !== 'FINISH'
        ? Math.round(((plan.total - remaining) / plan.total) * 100)
        : state === 'FINISH'
          ? 100
          : null
    const lastSeen = new Date(plan.online === false ? now - 47 * 60000 : now - ((i * 7) % 20) * 1000)
    return {
      id: `demo-${i}`,
      label,
      model: 'A1',
      maintenance_status: plan.maintenance ? 'maintenance' : plan.reserved ? 'reserved' : 'operational',
      status_note: plan.maintenance ? 'Nozzle replacement, back Friday' : (plan.reserved ?? null),
      filament_color: colorHex,
      filament_color_name: colorName,
      filament_type: i === 9 ? 'PETG' : 'PLA',
      status: {
        printer_id: `demo-${i}`,
        gcode_state: state,
        mc_percent: percent,
        mc_remaining_time: state === 'FINISH' ? 0 : remaining == null ? null : Math.round(remaining + ((now - lastSeen.getTime()) / 60000)),
        layer_num: percent == null ? null : Math.round((percent / 100) * 200),
        total_layer_num: percent == null ? null : 200,
        nozzle_temper: state === 'RUNNING' ? 220 : state === 'PREPARE' ? 168 : 27,
        bed_temper: state === 'RUNNING' || state === 'PREPARE' ? 65 : 26,
        wifi_signal: '-48dBm',
        is_online: plan.online !== false,
        last_seen: lastSeen.toISOString(),
        print_error: plan.error ?? 0,
        // Printing printers have a camera photo (demo mode shows an illustration, see lib/snapshots.ts)
        snapshot_at: state === 'RUNNING' || state === 'PAUSE' ? lastSeen.toISOString() : null,
        job_name: ['RUNNING', 'PREPARE', 'PAUSE'].includes(state) ? DEMO_FILES[i % DEMO_FILES.length] : null,
      },
    }
  })
}
