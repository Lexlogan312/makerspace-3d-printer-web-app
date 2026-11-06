/**
 * Property-based tests (fast-check): rules that must hold for any fleet, checked against
 * hundreds of generated cases instead of a few hand-picked ones. When one fails, fast-check
 * prints the smallest input it found that breaks the rule.
 */
import fc from 'fast-check'
import { describe as suite, expect, it } from 'vitest'
import { duration, hoursMinutes, localDay } from './format'
import {
  describe,
  filterViews,
  groupViews,
  isAvailable,
  isBusy,
  loadedColors,
  searchViews,
  STALE_AFTER_MS,
  summarize,
  type Phase,
  type PrinterView,
} from './printers'
import type { MaintenanceStatus, PublicPrinter } from './types'

const NOW = new Date('2026-10-05T18:00:00Z')
const PHASES: Phase[] = ['open', 'preparing', 'printing', 'paused', 'error', 'offline', 'maintenance', 'reserved']
const CANCELED_ERROR = 0x0300400c

const status = fc.record({
  gcode_state: fc.constantFrom('IDLE', 'PREPARE', 'SLICING', 'RUNNING', 'PAUSE', 'FINISH', 'FAILED', 'running', null),
  mc_percent: fc.option(fc.integer({ min: -10, max: 120 })),
  mc_remaining_time: fc.option(fc.integer({ min: 0, max: 5000 })),
  is_online: fc.boolean(),
  ageMs: fc.integer({ min: 0, max: 2 * STALE_AFTER_MS }),
  print_error: fc.constantFrom(0, 0, CANCELED_ERROR, 0x05008051),
})

const printer = fc.record({
  label: fc.string({ minLength: 1, maxLength: 12 }),
  maintenance_status: fc.constantFrom<MaintenanceStatus>('operational', 'operational', 'reserved', 'maintenance', 'offline_permanent'),
  color: fc.option(fc.constantFrom('White', 'Black', 'Sky Blue', 'Red')),
  status: fc.option(status),
})

type Generated = {
  label: string
  maintenance_status: MaintenanceStatus
  color: string | null
  status: { gcode_state: string | null; mc_percent: number | null; mc_remaining_time: number | null; is_online: boolean; ageMs: number; print_error: number } | null
}

let nextId = 0
function toPrinter(p: Generated): PublicPrinter {
  const s = p.status
  const id = `p${nextId++}`
  return {
    id,
    label: p.label,
    model: 'A1',
    maintenance_status: p.maintenance_status,
    filament_color: p.color ? '#FFFFFF' : null,
    filament_color_name: p.color,
    filament_type: 'PLA',
    status: s && {
      printer_id: id,
      gcode_state: s.gcode_state,
      mc_percent: s.mc_percent,
      mc_remaining_time: s.mc_remaining_time,
      layer_num: null,
      total_layer_num: null,
      nozzle_temper: 25,
      bed_temper: 25,
      wifi_signal: null,
      is_online: s.is_online,
      last_seen: new Date(NOW.getTime() - s.ageMs).toISOString(),
      print_error: s.print_error,
    },
  }
}

const views = fc.array(printer, { maxLength: 25 }).map((ps) => ps.map((p) => describe(toPrinter(p), NOW)))
const ids = (vs: PrinterView[]) => vs.map((v) => v.printer.id).sort()

suite('printer states (properties)', () => {
  it('every printer gets exactly one known state, within sensible bounds', () => {
    fc.assert(
      fc.property(printer, (p) => {
        const pr = toPrinter(p)
        const v = describe(pr, NOW)
        expect(PHASES).toContain(v.phase)
        if (v.progress != null) expect(v.progress).toBeGreaterThanOrEqual(0)
        if (v.progress != null) expect(v.progress).toBeLessThanOrEqual(100)
        if (v.minutesLeft != null) expect(v.minutesLeft).toBeGreaterThanOrEqual(0)
        if (v.phase === 'paused') expect(v.finishAt).toBeNull()
      }),
    )
  })

  it('staff status always wins over what the printer reports', () => {
    fc.assert(
      fc.property(printer, (p) => {
        const v = describe(toPrinter(p), NOW)
        if (p.maintenance_status === 'reserved') expect(v.phase).toBe('reserved')
        else if (p.maintenance_status !== 'operational') expect(v.phase).toBe('maintenance')
      }),
    )
  })

  it('a printer that is disconnected or silent too long is never shown as open or printing', () => {
    fc.assert(
      fc.property(printer, (p) => {
        const s = p.status
        const v = describe(toPrinter(p), NOW)
        if (p.maintenance_status === 'operational' && (!s || !s.is_online || s.ageMs > STALE_AFTER_MS)) {
          expect(v.phase).toBe('offline')
        }
      }),
    )
  })

  it('time left only counts down as time passes', () => {
    fc.assert(
      fc.property(printer, fc.integer({ min: 0, max: STALE_AFTER_MS }), (p, laterMs) => {
        const pr = toPrinter(p)
        const before = describe(pr, NOW)
        const after = describe(pr, new Date(NOW.getTime() + laterMs))
        if (before.minutesLeft != null && after.minutesLeft != null && after.phase === before.phase) {
          expect(after.minutesLeft).toBeLessThanOrEqual(before.minutesLeft)
        }
      }),
    )
  })
})

suite('the board (properties)', () => {
  it('shows every printer in exactly one section, in the order Open, Printing, Unavailable', () => {
    fc.assert(
      fc.property(views, (vs) => {
        const groups = groupViews(vs)
        expect(ids(groups.flatMap((g) => g.views))).toEqual(ids(vs))
        const order = ['open', 'busy', 'out']
        expect(groups.map((g) => order.indexOf(g.id))).toEqual([...groups.map((g) => order.indexOf(g.id))].sort())
        for (const g of groups) expect(g.views.length).toBeGreaterThan(0)
      }),
    )
  })

  it('lists printing printers soonest-finishing first', () => {
    fc.assert(
      fc.property(views, (vs) => {
        const busy = groupViews(vs).find((g) => g.id === 'busy')?.views ?? []
        const counting = busy.filter((v) => v.phase !== 'paused' && v.minutesLeft != null).map((v) => v.minutesLeft!)
        expect(counting).toEqual([...counting].sort((a, b) => a - b))
      }),
    )
  })

  it('the summary counts add up to the whole fleet', () => {
    fc.assert(
      fc.property(views, (vs) => {
        const s = summarize(vs)
        expect(s.available + s.busy + s.out).toBe(s.total)
        expect(s.total).toBe(vs.length)
        if (s.nextFree) expect(isBusy(s.nextFree)).toBe(true)
      }),
    )
  })

  it('filters only ever narrow the list, and "all" shows everything', () => {
    fc.assert(
      fc.property(views, fc.constantFrom('all', 'available', 'busy') as fc.Arbitrary<'all' | 'available' | 'busy'>, fc.option(fc.constantFrom('White', 'Red')), (vs, st, color) => {
        const shown = filterViews(vs, st, color)
        expect(shown.every((v) => vs.includes(v))).toBe(true)
        expect(filterViews(shown, st, color)).toEqual(shown)
        expect(filterViews(vs, 'all', null)).toEqual(vs)
        if (st === 'available') expect(shown.every(isAvailable)).toBe(true)
      }),
    )
  })

  it('search finds a printer by any part of its name, ignoring case', () => {
    fc.assert(
      fc.property(views, fc.nat(), (vs, pick) => {
        expect(searchViews(vs, '  ')).toEqual(vs)
        if (!vs.length) return
        const target = vs[pick % vs.length]
        const label = target.printer.label.trim()
        if (!label) return
        expect(searchViews(vs, label.toUpperCase())).toContain(target)
        expect(searchViews(vs, label).every((v) => vs.includes(v))).toBe(true)
      }),
    )
  })

  it('the filament list counts each in-service printer once, most common color first', () => {
    fc.assert(
      fc.property(views, (vs) => {
        const colors = loadedColors(vs)
        const eligible = vs.filter((v) => v.phase !== 'maintenance' && v.phase !== 'reserved' && v.printer.filament_color_name)
        expect(colors.reduce((n, c) => n + c.count, 0)).toBe(eligible.length)
        for (let i = 1; i < colors.length; i++) expect(colors[i - 1].count).toBeGreaterThanOrEqual(colors[i].count)
      }),
    )
  })
})

suite('formatting (properties)', () => {
  it('durations always read as hours and minutes that add back up', () => {
    fc.assert(
      fc.property(fc.double({ min: -100, max: 10_000, noNaN: true }), (minutes) => {
        const { h, m } = hoursMinutes(minutes)
        expect(h * 60 + m).toBe(Math.max(0, Math.round(minutes)))
        expect(m).toBeLessThan(60)
        expect(duration(minutes)).toMatch(/^(\d+ min|\d+ h|\d+ h \d+ min)$/)
      }),
    )
  })

  it('a calendar day is written as YYYY-MM-DD in local time', () => {
    fc.assert(
      fc.property(fc.date({ min: new Date('2020-01-01'), max: new Date('2040-01-01'), noInvalidDate: true }), (d) => {
        const day = localDay(d)
        expect(day).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        const [y, m, dd] = day.split('-').map(Number)
        expect([y, m - 1, dd]).toEqual([d.getFullYear(), d.getMonth(), d.getDate()])
      }),
    )
  })
})
