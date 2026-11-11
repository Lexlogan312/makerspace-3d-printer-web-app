import fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import { ALL_PER_HOUR, handle, PER_EMAIL_PER_DAY, type Deps } from '../../supabase/functions/request-reservation/handler.ts'
import { checkRequest, longDate, makerspaceToday, reservationEmail, type ReservationRequest } from '../../supabase/functions/request-reservation/request.ts'

const TODAY = '2026-10-29'
const NOW = new Date('2026-10-29T16:00:00Z') // noon in Ohio
const GOOD: ReservationRequest = {
  printerId: 'p1', name: 'Alex', email: 'a-student.1@onu.edu', date: '2026-10-30',
  time: '1-2PM', purpose: 'Capstone', message: "I'd like to reserve this", website: '',
}

describe('reservation request rules', () => {
  it('accepts a complete request', () => {
    expect(checkRequest(GOOD, TODAY)).toEqual({})
  })

  it('needs a name, an ONU email and a date from today on', () => {
    expect(checkRequest({ ...GOOD, name: ' ', email: '', date: '' }, TODAY)).toEqual({
      name: 'Enter your name.', email: 'Enter your ONU email.', date: 'Pick a date.',
    })
    expect(checkRequest({ ...GOOD, email: 'someone@gmail.com' }, TODAY).email).toBe('Use your @onu.edu email address.')
    expect(checkRequest({ ...GOOD, email: 'A-Student.1@ONU.EDU' }, TODAY)).toEqual({})
    expect(checkRequest({ ...GOOD, date: '2026-10-28' }, TODAY).date).toBe("That date's already passed.")
    expect(checkRequest({ ...GOOD, date: TODAY }, TODAY)).toEqual({})
    expect(checkRequest({ ...GOOD, date: '2028-01-01' }, TODAY).date).toBe('Pick a date within the next year.')
  })

  it('never accepts an address that could add email headers (property)', () => {
    const piece = fc.string({ unit: fc.constantFrom('a', '.', '-', '@', ' ', '\t', '\r', '\n'), maxLength: 8 })
    fc.assert(
      fc.property(piece, piece, (a, b) => {
        const email = `${a}x${b}@onu.edu`
        // Whatever is accepted is, once trimmed, one address on one line.
        if (!checkRequest({ ...GOOD, email }, TODAY).email) expect(email.trim()).toMatch(/^[^@\s]+@onu\.edu$/)
      }),
    )
  })

  it('uses the makerspace’s day, not the server’s', () => {
    expect(makerspaceToday(new Date('2026-10-30T03:00:00Z'))).toBe('2026-10-29') // 11 PM in Ohio
  })
})

describe('the email staff receive', () => {
  it('reads as the student wrote it, with who sent it at the end', () => {
    const { subject, text } = reservationEmail('Flint Lockwood', GOOD)
    expect(subject).toBe('3D Printer Reservation Request: Flint Lockwood')
    expect(text).toBe(
      "Hi,\n\nI'd like to reserve the Flint Lockwood 3D printer.\n\nWhen: Friday, October 30, 1-2PM\nFor: Capstone\n\n" +
        "I'd like to reserve this\n\nThanks,\nAlex\n\n--\nSent by Alex (a-student.1@onu.edu) from the Makerspace 3D Printer Dashboard.\n" +
        'Reply to this email to answer them directly.\n',
    )
  })

  it('leaves out optional fields left blank', () => {
    const { text } = reservationEmail('Fred Printstone', { ...GOOD, time: ' ', purpose: '', message: '' })
    expect(text.startsWith("Hi,\n\nI'd like to reserve the Fred Printstone 3D printer.\n\nWhen: Friday, October 30\n\nThanks,\nAlex\n")).toBe(true)
  })

  it('names the right day in any time zone', () => {
    expect(longDate('2026-01-01')).toBe('Thursday, January 1')
    expect(longDate('nonsense')).toBe('nonsense')
  })
})

/** A fake database and mailbox for the Edge Function's logic. */
function fakes(overrides: Partial<Deps> = {}) {
  const saved: { r: ReservationRequest; printer: string }[] = []
  const sent: { replyTo: string; subject: string; text: string }[] = []
  const marks: (string | null)[] = []
  const deps: Deps = {
    printerLabel: async (id) => (id === 'p1' ? 'Flint Lockwood' : null),
    countSince: async (_since, email) => saved.filter((s) => !email || s.r.email === email).length,
    save: async (r, printer) => {
      saved.push({ r, printer })
      return String(saved.length)
    },
    markSent: async (_id, error) => void marks.push(error),
    sendMail: async (m) => void sent.push(m),
    now: () => NOW,
    ...overrides,
  }
  return { deps, saved, sent, marks }
}

const post = (body: unknown) => new Request('https://x/request-reservation', { method: 'POST', body: JSON.stringify(body) })
const json = async (res: Response) => ({ status: res.status, body: await res.json() })

describe('the request-reservation function', () => {
  it('saves the request and emails staff, replying to the student', async () => {
    const f = fakes()
    expect(await json(await handle(post(GOOD), f.deps))).toEqual({ status: 200, body: { ok: true } })
    expect(f.saved).toHaveLength(1)
    expect(f.sent).toEqual([{ replyTo: GOOD.email, ...pick(reservationEmail('Flint Lockwood', GOOD)) }])
    expect(f.marks).toEqual([null])
  })

  it('turns away an incomplete request, with the reason', async () => {
    const f = fakes()
    expect(await json(await handle(post({ ...GOOD, email: 'x@gmail.com' }), f.deps))).toEqual({
      status: 400, body: { error: 'Use your @onu.edu email address.' },
    })
    expect(f.sent).toHaveLength(0)
  })

  it('turns away a printer that doesn’t exist', async () => {
    const res = await json(await handle(post({ ...GOOD, printerId: 'nope' }), fakes().deps))
    expect(res.status).toBe(400)
  })

  it('quietly ignores bots that fill in the hidden field', async () => {
    const f = fakes()
    expect((await handle(post({ ...GOOD, website: 'spam.example' }), f.deps)).status).toBe(200)
    expect(f.saved).toHaveLength(0)
    expect(f.sent).toHaveLength(0)
  })

  it(`allows ${PER_EMAIL_PER_DAY} requests a day per student`, async () => {
    const f = fakes()
    for (let i = 0; i < PER_EMAIL_PER_DAY; i++) expect((await handle(post(GOOD), f.deps)).status).toBe(200)
    expect((await handle(post({ ...GOOD, email: GOOD.email.toUpperCase() }), f.deps)).status).toBe(429)
    expect(f.sent).toHaveLength(PER_EMAIL_PER_DAY)
  })

  it(`stops after ${ALL_PER_HOUR} requests an hour from everyone`, async () => {
    const f = fakes({ countSince: async (_since, email) => (email ? 0 : ALL_PER_HOUR) })
    expect((await handle(post(GOOD), f.deps)).status).toBe(429)
    expect(f.sent).toHaveLength(0)
  })

  it('says so when the email can’t be sent, and records why', async () => {
    const f = fakes({ sendMail: async () => { throw new Error('Invalid login') } })
    const res = await json(await handle(post(GOOD), f.deps))
    expect(res.status).toBe(502)
    expect(f.marks).toEqual(['Invalid login'])
  })

  it('answers with a readable error even when the database fails', async () => {
    const f = fakes({ countSince: async () => { throw new Error('connection refused') } })
    const res = await handle(post(GOOD), f.deps)
    expect(res.status).toBe(500)
    expect(res.headers.get('Access-Control-Allow-Origin')).toBe('*')
    expect(typeof (await res.json()).error).toBe('string')
  })

  it('lets the website ask first (CORS) and refuses anything but POST', async () => {
    const f = fakes()
    expect((await handle(new Request('https://x', { method: 'OPTIONS' }), f.deps)).status).toBe(204)
    expect((await handle(new Request('https://x', { method: 'GET' }), f.deps)).status).toBe(405)
    expect((await handle(new Request('https://x', { method: 'POST', body: 'not json' }), f.deps)).status).toBe(400)
  })
})

function pick(e: { subject: string; text: string }) {
  return { subject: e.subject, text: e.text }
}
