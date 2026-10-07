import { createClient } from '@supabase/supabase-js'
import { env } from './env'

/**
 * One client for the whole app. It uses the publishable key: the public board reads what
 * row-level security allows anyone to read, and signed-in staff get admin access through
 * the `admins` table policies.
 */
export const supabase = createClient(env.supabaseUrl || 'http://localhost', env.supabaseKey || 'missing', {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
  realtime: { params: { eventsPerSecond: 10 } },
})

/** Turn a Supabase/PostgREST error into a sentence staff can act on. */
export function explain(error: { message?: string; code?: string } | null | undefined): string {
  if (!error) return 'Something went wrong.'
  if (error.code === '23505') return 'That printer is already registered (the serial number is taken).'
  if (error.code === '42501') return "Your account doesn't have permission to do that."
  if (error.message?.includes('Failed to fetch')) return "Can't reach the database. Check your connection and try again."
  return error.message ?? 'Something went wrong.'
}
