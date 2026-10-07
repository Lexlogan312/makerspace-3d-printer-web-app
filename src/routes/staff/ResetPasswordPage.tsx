import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { Banner, Button, Field, TextInput } from '../../components/ui'
import { supabase } from '../../lib/supabase'

/** Where the password-reset email lands. Supabase signs the visitor in from the link. */
export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const [ready, setReady] = useState(false)
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    void supabase.auth.getSession().then(({ data }) => setReady(Boolean(data.session)))
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' || session) setReady(true)
    })
    return () => data.subscription.unsubscribe()
  }, [])

  const tooShort = password.length > 0 && password.length < 10
  const mismatch = confirm.length > 0 && confirm !== password

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (tooShort || mismatch || !password) return
    setBusy(true)
    const { error } = await supabase.auth.updateUser({ password })
    setBusy(false)
    if (error) return setError(error.message)
    navigate('/staff', { replace: true })
  }

  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-sm flex-col justify-center gap-6 px-5 py-10">
      <h1 className="text-2xl font-semibold tracking-[-0.02em]">Choose a new password</h1>
      {!ready ? (
        <Banner tone="warning" title="This link has expired or was already used">
          <Link to="/staff/login" className="font-medium text-ink underline">
            Request a new reset link
          </Link>
        </Banner>
      ) : (
        <form onSubmit={(e) => void submit(e)} className="flex flex-col gap-4" noValidate>
          <Field label="New password" hint="At least 10 characters." error={tooShort ? 'Use at least 10 characters.' : null}>
            {(p) => <TextInput {...p} type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />}
          </Field>
          <Field label="Type it again" error={mismatch ? "The two passwords don't match." : null}>
            {(p) => <TextInput {...p} type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />}
          </Field>
          {error && <p role="alert" className="text-sm font-medium text-alert">{error}</p>}
          <Button type="submit" variant="primary" loading={busy} disabled={!password || tooShort || mismatch || !confirm} className="h-11">
            Save password
          </Button>
        </form>
      )}
    </main>
  )
}
