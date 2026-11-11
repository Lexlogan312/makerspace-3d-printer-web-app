/**
 * What the Edge Function does with each request, separate from Deno, the database and Gmail
 * (index.ts plugs those in), so the dashboard's tests can run it with fakes.
 */
import { checkRequest, makerspaceToday, reservationEmail, type ReservationRequest } from './request.ts'

/** Requests one student can send in a day, and everyone together in an hour (a cap on spam). */
export const PER_EMAIL_PER_DAY = 3
export const ALL_PER_HOUR = 20

export interface Deps {
  /** The printer's name, or null if there's no such printer in use. */
  printerLabel(printerId: string): Promise<string | null>
  /** Requests saved since `since`, from `email` if given, otherwise from anyone. */
  countSince(since: Date, email?: string): Promise<number>
  /** Saves the request (staff can see it later) and returns its id. */
  save(r: ReservationRequest, printer: string): Promise<string>
  /** Records whether the email went out. */
  markSent(id: string, error: string | null): Promise<void>
  sendMail(message: { replyTo: string; subject: string; text: string }): Promise<void>
  now(): Date
}

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

function reply(status: number, body: { ok: true } | { error: string }): Response {
  return new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } })
}

const text = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '')

export async function handle(req: Request, deps: Deps): Promise<Response> {
  try {
    return await respond(req, deps)
  } catch {
    // The database or mail server failed unexpectedly; still answer in a way the page can show.
    return reply(500, { error: "Your request couldn't be sent right now. Please try again later, or ask makerspace staff in person." })
  }
}

async function respond(req: Request, deps: Deps): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS })
  if (req.method !== 'POST') return reply(405, { error: 'Use POST.' })

  let raw: Record<string, unknown>
  try {
    raw = await req.json()
  } catch {
    return reply(400, { error: "That request couldn't be read." })
  }
  const r: ReservationRequest = {
    printerId: text(raw.printerId, 64),
    name: text(raw.name, 200),
    email: text(raw.email, 200).trim(),
    date: text(raw.date, 20),
    time: text(raw.time, 200),
    purpose: text(raw.purpose, 400),
    message: text(raw.message, 4000),
    website: text(raw.website, 200),
  }

  // A bot filled in the hidden field: say it worked, send nothing.
  if (r.website) return reply(200, { ok: true })

  const now = deps.now()
  const problems = Object.values(checkRequest(r, makerspaceToday(now)))
  if (problems.length) return reply(400, { error: problems[0] })

  const printer = r.printerId ? await deps.printerLabel(r.printerId) : null
  if (!printer) return reply(400, { error: "That printer couldn't be found. Reload the page and try again." })

  if ((await deps.countSince(new Date(now.getTime() - 86_400_000), r.email.toLowerCase())) >= PER_EMAIL_PER_DAY) {
    return reply(429, { error: `You've sent ${PER_EMAIL_PER_DAY} requests today. Staff will reply to those; ask in person if it's urgent.` })
  }
  if ((await deps.countSince(new Date(now.getTime() - 3_600_000))) >= ALL_PER_HOUR) {
    return reply(429, { error: 'Too many requests right now. Please try again in an hour, or ask makerspace staff in person.' })
  }

  const id = await deps.save({ ...r, email: r.email.toLowerCase() }, printer)
  try {
    const { subject, text: body } = reservationEmail(printer, r)
    await deps.sendMail({ replyTo: r.email, subject, text: body })
  } catch (e) {
    await deps.markSent(id, e instanceof Error ? e.message : String(e)).catch(() => {})
    return reply(502, { error: "Your request couldn't be sent right now. Please try again later, or ask makerspace staff in person." })
  }
  await deps.markSent(id, null).catch(() => {})
  return reply(200, { ok: true })
}
