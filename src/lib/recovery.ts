/**
 * Whether this visit came from a password-reset email. Supabase signals it (PASSWORD_RECOVERY)
 * when it signs someone in from a reset link; main.tsx records it here, since that can happen
 * before the set-a-password page has loaded. Someone who arrives that way has forgotten their
 * password, so the page doesn't ask for the current one. The flag lasts for this tab only and is
 * cleared once the new password is saved.
 */
const KEY = 'password-recovery'

export function markRecovery() {
  try {
    sessionStorage.setItem(KEY, '1')
  } catch {
    /* the page's own listener still catches the event if it's already open */
  }
}

export function isRecovery(): boolean {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export function clearRecovery() {
  try {
    sessionStorage.removeItem(KEY)
  } catch {
    /* nothing to clear */
  }
}
