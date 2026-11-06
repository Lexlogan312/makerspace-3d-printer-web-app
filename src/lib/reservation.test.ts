import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { EMPTY, longDate, requestEmail } from './reservation'

describe('reservation request email', () => {
  it('writes the full request', () => {
    const { subject, body } = requestEmail('Flint Lockwood', {
      name: 'Alex',
      date: '2026-10-30',
      time: '1-2PM',
      purpose: 'Capstone',
      message: "I'd like to reserve this",
    })
    expect(subject).toBe('3D Printer Reservation Request: Flint Lockwood')
    expect(body).toBe(
      "Hi,\n\nI'd like to reserve the Flint Lockwood 3D printer.\n\nWhen: Friday, October 30, 1-2PM\nFor: Capstone\n\nI'd like to reserve this\n\nThanks,\nAlex\n",
    )
  })

  it('leaves out optional fields left blank', () => {
    const { body } = requestEmail('Fred Printstone', { ...EMPTY, name: 'Sam', date: '2026-11-06', time: '  ', purpose: ' ' })
    expect(body).toBe("Hi,\n\nI'd like to reserve the Fred Printstone 3D printer.\n\nWhen: Friday, November 6\n\nThanks,\nSam\n")
  })

  it('reads the date as a local day, not UTC (no off-by-one in the evening)', () => {
    expect(longDate('2026-01-01')).toBe('Thursday, January 1')
    expect(longDate('not a date')).toBe('not a date')
  })

  it('always names the printer, the date and the student, whatever they type (property)', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 20 }),
        fc.string({ minLength: 1, maxLength: 20 }).filter((s) => s.trim() !== ''),
        fc.date({ min: new Date('2026-01-01'), max: new Date('2030-12-31'), noInvalidDate: true }),
        fc.string(),
        fc.string(),
        (printer, name, d, purpose, message) => {
          const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
          const { subject, body } = requestEmail(printer, { name, date, time: '', purpose, message })
          expect(subject).toContain(printer)
          expect(body).toContain(`the ${printer} 3D printer`)
          expect(body).toContain(`When: ${longDate(date)}`)
          expect(body.trimEnd().endsWith(name.trim())).toBe(true)
          if (purpose.trim()) expect(body).toContain(`For: ${purpose.trim()}`)
        },
      ),
    )
  })
})
