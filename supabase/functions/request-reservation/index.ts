/**
 * Supabase Edge Function: emails a student's reservation request to staff through the
 * makerspace's Gmail account. The student's address is the Reply-To, so staff answer by replying.
 *
 * Secrets (Supabase → Edge Functions → Secrets): GMAIL_USER, GMAIL_APP_PASSWORD, and
 * RESERVATION_EMAIL (where requests go). Deploy with `npx supabase functions deploy
 * request-reservation` (see the README); supabase/config.toml lets anyone call it without signing in.
 */
import { createClient } from 'npm:@supabase/supabase-js@2'
import nodemailer from 'npm:nodemailer@6'
import { handle } from './handler.ts'

const env = (name: string) => Deno.env.get(name) ?? ''

// The project's secret key, supplied by Supabase: the legacy service-role key, or the first of
// the newer secret keys.
const secretKey = env('SUPABASE_SERVICE_ROLE_KEY') || Object.values(JSON.parse(env('SUPABASE_SECRET_KEYS') || '{}'))[0]
const db = createClient(env('SUPABASE_URL'), String(secretKey), { auth: { persistSession: false } })

// Gmail over SSL on port 465 (Supabase blocks outgoing ports 25 and 587).
const gmail = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: { user: env('GMAIL_USER'), pass: env('GMAIL_APP_PASSWORD') },
})

Deno.serve((req) =>
  handle(req, {
    async printerLabel(printerId) {
      const { data } = await db.from('printers').select('label').eq('id', printerId).neq('maintenance_status', 'offline_permanent').maybeSingle()
      return data?.label ?? null
    },
    async countSince(since, email) {
      let q = db.from('reservation_requests').select('id', { count: 'exact', head: true }).gte('created_at', since.toISOString())
      if (email) q = q.eq('email', email)
      const { count, error } = await q
      if (error) throw error
      return count ?? 0
    },
    async save(r, printer) {
      const { data, error } = await db
        .from('reservation_requests')
        .insert({
          printer_id: r.printerId, printer_label: printer, name: r.name.trim(), email: r.email, date: r.date,
          time: r.time.trim() || null, purpose: r.purpose.trim() || null, message: r.message.trim() || null,
        })
        .select('id')
        .single()
      if (error) throw error
      return data.id as string
    },
    async markSent(id, error) {
      await db.from('reservation_requests').update(error ? { send_error: error } : { sent_at: new Date().toISOString() }).eq('id', id)
    },
    async sendMail({ replyTo, subject, text }) {
      await gmail.sendMail({ from: `Makerspace 3D Printers <${env('GMAIL_USER')}>`, to: env('RESERVATION_EMAIL'), replyTo, subject, text })
    },
    now: () => new Date(),
  }),
)
