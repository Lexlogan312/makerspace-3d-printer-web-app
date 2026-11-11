/**
 * A student's request to reserve a printer: the rules for what's accepted, and the email staff
 * receive. Shared by the form in the dashboard (src/routes/board/RequestPrinter.tsx) and the
 * Supabase Edge Function that sends it (index.ts), so the two can never disagree.
 * Plain TypeScript with no imports, so it runs in both the browser and Deno.
 */

/** Only ONU addresses: requests come from students, and staff reply to this address. */
export const EMAIL_DOMAIN = 'onu.edu'

export interface ReservationRequest {
  printerId: string
  name: string
  email: string
  date: string // YYYY-MM-DD
  time: string
  purpose: string
  message: string
  /** A field people never see; only bots fill it in. */
  website?: string
}

export type Field = 'name' | 'email' | 'date' | 'time' | 'purpose' | 'message'
export type FieldErrors = Partial<Record<Field, string>>

export const LIMITS = { name: 80, email: 120, time: 40, purpose: 100, message: 1000 } as const

/** Today's date (YYYY-MM-DD) in the makerspace's time zone. */
export function makerspaceToday(now: Date): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(now)
}

const DAY_MS = 86_400_000

/**
 * What's wrong with a request, by field; empty when it's fine. `today` is YYYY-MM-DD, so the
 * browser can pass the visitor's day and the server the makerspace's.
 */
export function checkRequest(r: ReservationRequest, today: string): FieldErrors {
  const errors: FieldErrors = {}
  const name = r.name.trim()
  const email = r.email.trim()

  if (!name) errors.name = 'Enter your name.'
  else if (name.length > LIMITS.name) errors.name = `Keep it under ${LIMITS.name} characters.`

  if (!email) errors.email = 'Enter your ONU email.'
  else if (email.length > LIMITS.email || !new RegExp(`^[^@\\s]+@${EMAIL_DOMAIN.replace('.', '\\.')}$`, 'i').test(email)) {
    errors.email = `Use your @${EMAIL_DOMAIN} email address.`
  }

  if (!r.date) errors.date = 'Pick a date.'
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date) || Number.isNaN(Date.parse(`${r.date}T12:00:00Z`))) errors.date = 'Pick a date.'
  else if (r.date < today) errors.date = "That date's already passed."
  else if (Date.parse(`${r.date}T12:00:00Z`) - Date.parse(`${today}T12:00:00Z`) > 366 * DAY_MS) errors.date = 'Pick a date within the next year.'

  if (r.time.trim().length > LIMITS.time) errors.time = `Keep it under ${LIMITS.time} characters.`
  if (r.purpose.trim().length > LIMITS.purpose) errors.purpose = `Keep it under ${LIMITS.purpose} characters.`
  if (r.message.trim().length > LIMITS.message) errors.message = `Keep it under ${LIMITS.message} characters.`
  return errors
}

/** "2026-11-06" as "Friday, November 6" (a calendar day, so no time zone can shift it). */
export function longDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC',
  })
}

/** The email staff receive. Replying to it goes to the student. Blank optional fields are left out. */
export function reservationEmail(printer: string, r: ReservationRequest): { subject: string; text: string } {
  const name = r.name.trim()
  const email = r.email.trim()
  return {
    subject: `3D Printer Reservation Request: ${printer}`,
    text: [
      'Hi,',
      '',
      `I'd like to reserve the ${printer} 3D printer.`,
      '',
      `When: ${longDate(r.date)}${r.time.trim() ? `, ${r.time.trim()}` : ''}`,
      ...(r.purpose.trim() ? [`For: ${r.purpose.trim()}`] : []),
      ...(r.message.trim() ? ['', r.message.trim()] : []),
      '',
      'Thanks,',
      name,
      '',
      '--',
      `Sent by ${name} (${email}) from the Makerspace 3D Printer Dashboard.`,
      'Reply to this email to answer them directly.',
      '',
    ].join('\n'),
  }
}
