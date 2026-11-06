import fc from 'fast-check'
import { beforeAll, describe as suite, expect, it } from 'vitest'
import { errorInfo, formatErrorCode, setErrorCodes } from './errors'
import { look } from './phase'
import { describe } from './printers'
import type { PublicPrinter } from './types'

const NOW = new Date('2026-10-05T18:00:00Z')

function pausedWith(print_error: number): PublicPrinter {
  return {
    id: 'p', label: 'Fred', model: 'A1', maintenance_status: 'operational',
    filament_color: null, filament_color_name: null, filament_type: null,
    status: {
      printer_id: 'p', gcode_state: 'PAUSE', mc_percent: 40, mc_remaining_time: 30, layer_num: null,
      total_layer_num: null, nozzle_temper: null, bed_temper: null, wifi_signal: null, is_online: true,
      last_seen: NOW.toISOString(), print_error,
    },
  }
}

suite('printer error codes', () => {
  beforeAll(() =>
    setErrorCodes([
      { code: '07FF-8011', category: 'filament', label: 'Filament ran out', details: 'External filament has run out; please load a new filament.' },
      { code: '07FF-8006', category: 'loading', label: 'Loading filament', details: null },
      { code: '0300-8019', category: 'printer', label: 'No build plate detected', details: null },
    ]),
  )

  it('writes codes the way Bambu does', () => {
    expect(formatErrorCode(0x07ff8011)).toBe('07FF-8011')
    expect(formatErrorCode(0x0300400c)).toBe('0300-400C')
  })

  it('reads every code back exactly (property)', () => {
    fc.assert(
      fc.property(fc.integer({ min: 1, max: 0xffffffff }), (code) => {
        const text = formatErrorCode(code)
        expect(text).toMatch(/^[0-9A-F]{4}-[0-9A-F]{4}$/)
        expect(parseInt(text.replace('-', ''), 16)).toBe(code)
      }),
    )
  })

  it('treats an unlisted code as a printer problem, showing its code', () => {
    expect(errorInfo(0x0300ffff)).toEqual({ code: '0300-FFFF', category: 'printer', label: 'Printer error 0300-FFFF', details: null })
    expect(errorInfo(0)).toBeNull()
  })

  it('always knows a cancel, even if the list leaves it out', () => {
    expect(errorInfo(0x0300400c)?.category).toBe('canceled')
  })

  it('says why a printer stopped', () => {
    const v = describe(pausedWith(0x07ff8011), NOW)
    expect(v.phase).toBe('error')
    expect(look(v, NOW).detail).toBe('Filament ran out')
    expect(look(describe(pausedWith(0x0300ffff), NOW), NOW).detail).toBe('Printer error 0300-FFFF')
  })

  it('shows loading filament and cancels as paused, not as a problem', () => {
    const loading = describe(pausedWith(0x07ff8006), NOW)
    expect(loading.phase).toBe('paused')
    expect(look(loading, NOW).detail).toBe('Loading filament')
    expect(describe(pausedWith(0x0300400c), NOW).phase).toBe('paused')
  })
})
