/** "1:42" for the LED readout (hours:minutes), "0:07" under an hour. */
export function readout(minutes: number): string {
  const m = Math.max(0, Math.round(minutes))
  const h = Math.floor(m / 60)
  return `${h}:${String(m % 60).padStart(2, '0')}`
}

/** "1 h 42 min", "7 min" for screen readers and plain text. */
export function duration(minutes: number): string {
  const m = Math.max(0, Math.round(minutes))
  const h = Math.floor(m / 60)
  const rest = m % 60
  if (h === 0) return `${rest} min`
  if (rest === 0) return `${h} h`
  return `${h} h ${rest} min`
}

const clockFmt = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' })
const dayFmt = new Intl.DateTimeFormat(undefined, { weekday: 'short' })
const dateFmt = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' })
const dateTimeFmt = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

/** "3:42 PM", or "Tue 9:10 AM" when it isn't today. */
export function clock(date: Date, now = new Date()): string {
  const sameDay = date.toDateString() === now.toDateString()
  const tomorrow = new Date(now)
  tomorrow.setDate(now.getDate() + 1)
  if (sameDay) return clockFmt.format(date)
  if (date.toDateString() === tomorrow.toDateString()) return `tomorrow ${clockFmt.format(date)}`
  return `${dayFmt.format(date)} ${clockFmt.format(date)}`
}

export const shortDate = (date: Date) => dateFmt.format(date)
export const dateTime = (date: Date) => dateTimeFmt.format(date)

/** "just now", "40 s ago", "12 min ago", "3 h ago", or a date. */
export function ago(date: Date, now = new Date()): string {
  const s = Math.round((now.getTime() - date.getTime()) / 1000)
  if (s < 10) return 'just now'
  if (s < 60) return `${s} s ago`
  const m = Math.round(s / 60)
  if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} h ago`
  return dateTime(date)
}

export function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`
}

export function percent(value: number, digits = 0): string {
  return `${value.toFixed(digits)}%`
}
