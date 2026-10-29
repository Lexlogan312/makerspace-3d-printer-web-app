import { describe as suite, expect, it } from 'vitest'
import { clock, duration, hoursMinutes } from './format'
import { look } from './phase'
import { describe, filterViews, groupViews, isAvailable, loadedColors, sortViews, summarize, STALE_AFTER_MS } from './printers'
import type { PrinterStatusRow, PublicPrinter } from './types'

const NOW = new Date('2026-10-05T18:00:00Z')

function printer(label: string, status: Partial<PrinterStatusRow> | null, extra: Partial<PublicPrinter> = {}): PublicPrinter {
  return {
    id: label,
    label,
    model: 'A1',
    maintenance_status: 'operational',
    filament_color: '#FFFFFF',
    filament_color_name: 'White',
    filament_type: 'PLA',
    status:
      status === null
        ? null
        : {
            printer_id: label,
            gcode_state: 'IDLE',
            mc_percent: null,
            mc_remaining_time: null,
            layer_num: null,
            total_layer_num: null,
            nozzle_temper: 25,
            bed_temper: 25,
            wifi_signal: '-50dBm',
            is_online: true,
            last_seen: NOW.toISOString(),
            print_error: 0,
            ...status,
          },
    ...extra,
  }
}

suite('describe', () => {
  it('reads an idle printer as open', () => {
    expect(describe(printer('A', {}), NOW).phase).toBe('open')
  })

  it('counts a running print down from the last report', () => {
    const twoMinAgo = new Date(NOW.getTime() - 2 * 60000).toISOString()
    const v = describe(printer('A', { gcode_state: 'RUNNING', mc_remaining_time: 45, mc_percent: 60, last_seen: twoMinAgo }), NOW)
    expect(v.phase).toBe('printing')
    expect(v.minutesLeft).toBe(43)
    expect(v.finishAt?.toISOString()).toBe(new Date(NOW.getTime() + 43 * 60000).toISOString())
    expect(v.progress).toBe(60)
  })

  it('treats finished, failed and canceled printers as open', () => {
    expect(describe(printer('A', { gcode_state: 'FINISH' }), NOW).phase).toBe('open')
    expect(describe(printer('A', { gcode_state: 'FAILED', print_error: 0x0300400c }), NOW).phase).toBe('open')
    expect(describe(printer('A', { gcode_state: 'FAILED' }), NOW).phase).toBe('open')
  })

  it('marks stale or disconnected printers offline', () => {
    const old = new Date(NOW.getTime() - STALE_AFTER_MS - 1000).toISOString()
    expect(describe(printer('A', { last_seen: old, gcode_state: 'RUNNING' }), NOW).phase).toBe('offline')
    expect(describe(printer('A', { is_online: false }), NOW).phase).toBe('offline')
    expect(describe(printer('A', null), NOW).phase).toBe('offline')
  })

  it('lets maintenance override everything', () => {
    expect(describe(printer('A', { gcode_state: 'RUNNING' }, { maintenance_status: 'maintenance' }), NOW).phase).toBe('maintenance')
  })

  it('shows reserved printers as reserved and unavailable, whatever they are doing', () => {
    const v = describe(printer('A', { gcode_state: 'IDLE' }, { maintenance_status: 'reserved' }), NOW)
    expect(v.phase).toBe('reserved')
    expect(isAvailable(v)).toBe(false)
  })

  it('flags a paused print with an error as needing attention, and keeps paused time frozen', () => {
    expect(describe(printer('A', { gcode_state: 'PAUSE', print_error: 0x0500c010 }), NOW).phase).toBe('error')
    const old = new Date(NOW.getTime() - 60000).toISOString()
    expect(describe(printer('A', { gcode_state: 'PAUSE', mc_remaining_time: 30, last_seen: old }), NOW).minutesLeft).toBe(30)
  })
})

suite('board ordering and counts', () => {
  const views = [
    printer('Zed', { gcode_state: 'RUNNING', mc_remaining_time: 50 }),
    printer('Amy', { gcode_state: 'RUNNING', mc_remaining_time: 5 }),
    printer('Bob', {}),
    printer('Cal', { gcode_state: 'FINISH' }, { filament_color_name: 'Red', filament_color: '#EA140E' }),
    printer('Dee', { is_online: false }),
  ].map((p) => describe(p, NOW))

  it('puts open printers first, then whatever finishes soonest', () => {
    expect(sortViews(views, 'available').map((v) => v.printer.label)).toEqual(['Bob', 'Cal', 'Amy', 'Zed', 'Dee'])
    expect(sortViews(views, 'name').map((v) => v.printer.label)).toEqual(['Amy', 'Bob', 'Cal', 'Dee', 'Zed'])
    // Sections: open first, then printing, then unavailable; the order inside follows the board sort.
    const groups = groupViews(views)
    expect(groups[0].id).toBe('open')
    expect(groups.flatMap((g) => g.views.map((v) => v.printer.label))).toEqual(sortViews(views, 'available').map((v) => v.printer.label))
  })

  it('summarizes availability and the next print to finish', () => {
    const s = summarize(views)
    expect(s).toMatchObject({ total: 5, available: 2, busy: 2, out: 1 })
    expect(s.nextFree?.printer.label).toBe('Amy')
  })

  it('filters by status and color', () => {
    expect(filterViews(views, 'available', null).map((v) => v.printer.label).sort()).toEqual(['Bob', 'Cal'])
    expect(filterViews(views, 'all', 'Red').map((v) => v.printer.label)).toEqual(['Cal'])
    expect(loadedColors(views)[0]).toMatchObject({ name: 'White', count: 4 })
  })

  it('never shows the same thing twice on a card: the label, headline and detail differ', () => {
    for (const v of views) {
      const l = look(v, NOW)
      expect(l.headline).not.toBe(l.label)
      expect(l.detail).not.toBe(l.headline)
    }
  })
})

suite('format', () => {
  it('formats times and durations', () => {
    expect(hoursMinutes(102)).toEqual({ h: 1, m: 42 })
    expect(hoursMinutes(7)).toEqual({ h: 0, m: 7 })
    expect(duration(102)).toBe('1 h 42 min')
    expect(duration(60)).toBe('1 h')
    expect(duration(7)).toBe('7 min')
  })

  it('says "tomorrow" for a finish after midnight', () => {
    const late = new Date(2026, 9, 5, 23, 30)
    expect(clock(new Date(2026, 9, 6, 1, 15), late)).toMatch(/^tomorrow /)
  })
})
