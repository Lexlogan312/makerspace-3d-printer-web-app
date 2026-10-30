import { markRecovery } from './recovery'

/**
 * Imported first in main.tsx, before the Supabase client reads (and clears) the sign-in details
 * from the address. An invitation link signs the new person in without a password, and a
 * password-reset link signs in someone who forgot theirs; either way they need to choose a password
 * without being asked for a current one.
 */
const landing = `${window.location.hash}&${window.location.search}`
if (/[#&?]type=(invite|recovery)\b/.test(landing)) markRecovery()
