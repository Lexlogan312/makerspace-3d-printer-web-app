/** The reservation request a student emails to staff (see routes/board/RequestPrinter.tsx). */

export type Request = { name: string; date: string; time: string; purpose: string; message: string }
export const EMPTY: Request = { name: '', date: '', time: '', purpose: '', message: '' }

/** "2026-11-06" as "Thursday, November 6" (read as a local date, not UTC midnight). */
export function longDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

/** The email's subject and body. Optional fields left blank are left out. */
export function requestEmail(printer: string, r: Request) {
  const name = r.name.trim()
  return {
    subject: `3D Printer Reservation Request: ${printer}`,
    body: [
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
    ].join('\n'),
  }
}
