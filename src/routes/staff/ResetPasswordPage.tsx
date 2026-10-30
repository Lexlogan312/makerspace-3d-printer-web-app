import { useEffect, useState, type FormEvent } from 'react'
import { AuthShell } from '../../components/AuthShell'
import { Link, useNavigate } from 'react-router'
import { Banner, Button, Field, TextInput } from '../../components/ui'
import { clearRecovery, isRecovery } from '../../lib/recovery'
import { supabase } from '../../lib/supabase'

/**
 * Set a new password, two ways:
 * - Forgot password, or a new staff member's invitation: the email's link signs the person in, and
 *   they choose a password without being asked for an old one (see lib/authLanding.ts).
 * - Change password (the account menu): they're signed in normally, so they must also give their
 *   current password, so someone at an unattended signed-in computer can't take the account over.
 */
export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const [ready, setReady] = useState(false)
  const [recovery, setRecovery] = useState(isRecovery)
  const [email, setEmail] = useState<string | null>(null)
  const [current, setCurrent] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [wrongCurrent, setWrongCurrent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => {
      setReady(Boolean(data.session))
      setEmail(data.session?.user.email ?? null)
    })
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') setRecovery(true)
      if (event === 'PASSWORD_RECOVERY' || session) setReady(true)
      if (session?.user.email) setEmail(session.user.email)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const tooShort = password.length > 0 && password.length < 10
  const mismatch = confirm.length > 0 && confirm !== password
  const sameAsCurrent = !recovery && password.length > 0 && password === current
  const missing = !password || !confirm || (!recovery && !current)

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (tooShort || mismatch || sameAsCurrent || missing) return
    setBusy(true)
    setError(null)
    setWrongCurrent(false)
    if (!recovery) {
      // Check the current password by signing in with it (same account, so nothing else changes).
      if (!email) {
        setBusy(false)
        return setError("Couldn't tell which account is signed in. Sign out and in again, then try once more.")
      }
      const check = await supabase.auth.signInWithPassword({ email, password: current })
      if (check.error) {
        setBusy(false)
        return setWrongCurrent(true)
      }
    }
    const { error } = await supabase.auth.updateUser({ password })
    setBusy(false)
    if (error) return setError(error.message)
    clearRecovery()
    setDone(true)
    setTimeout(() => navigate('/', { replace: true }), 1500)
  }

  return (
    <AuthShell title={recovery ? 'Choose your password' : 'Change your password'}>
      {!ready ? (
        <Banner inset tone="warning" title="This reset link has expired, or you're signed out">
          <Link to="/staff/login" className="font-medium text-ink underline">
            Sign in, or request a new reset link
          </Link>
        </Banner>
      ) : done ? (
        <Banner inset tone="success" title="Password changed">
          Taking you back to the board…
        </Banner>
      ) : (
        <form onSubmit={(e) => void submit(e)} className="flex flex-col gap-4" noValidate>
          {!recovery && (
            <Field label="Current password" error={wrongCurrent ? "That's not your current password." : null}>
              {(p) => (
                <TextInput {...p} type="password" autoComplete="current-password" value={current} onChange={(e) => { setCurrent(e.target.value); setWrongCurrent(false) }} autoFocus />
              )}
            </Field>
          )}
          <Field label="New password" hint="At least 10 characters." error={tooShort ? 'Use at least 10 characters.' : sameAsCurrent ? "That's the same as your current password." : null}>
            {(p) => <TextInput {...p} type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />}
          </Field>
          <Field label="Type it again" error={mismatch ? "The two passwords don't match." : null}>
            {(p) => <TextInput {...p} type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />}
          </Field>
          {error && <p role="alert" className="text-sm font-medium text-alert-ink">{error}</p>}
          <div className="flex items-center justify-between gap-3">
            <Link to="/" className="text-sm font-medium text-ink-2 hover:text-ink">
              Cancel
            </Link>
            <Button type="submit" variant="primary" loading={busy} disabled={missing || tooShort || mismatch || sameAsCurrent} className="h-11">
              Save password
            </Button>
          </div>
        </form>
      )}
    </AuthShell>
  )
}
