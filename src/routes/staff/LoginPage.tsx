import { ArrowLeftIcon } from '@phosphor-icons/react'
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { Banner, Button, Field, TextInput } from '../../components/ui'
import { useSession } from '../../data/auth'
import { env, isDemo } from '../../lib/env'
import { supabase } from '../../lib/supabase'

export default function LoginPage() {
  const { staff } = useSession()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/staff'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const [mode, setMode] = useState<'signin' | 'reset' | 'reset-sent'>('signin')

  if (staff && !isDemo()) return <Navigate to={from} replace />

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setBusy(true)
    if (mode === 'signin') {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
      setBusy(false)
      if (error) {
        setError(
          error.message.includes('Invalid login')
            ? "That email and password don't match a staff account."
            : error.message.includes('fetch')
              ? "Can't reach the sign-in service. Check your connection."
              : error.message,
        )
        return
      }
      navigate(from, { replace: true })
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${env.siteUrl}/staff/reset-password` })
      setBusy(false)
      if (error) {
        setError(error.message)
        return
      }
      setMode('reset-sent')
    }
  }

  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-sm flex-col justify-center gap-6 px-5 py-10">
      <Link to="/" className="inline-flex w-fit items-center gap-1.5 rounded text-sm text-ink-2 hover:text-ink">
        <ArrowLeftIcon size={14} />
        Back to the printers
      </Link>
      <div>
        <img src="/icon.svg" alt="" width={40} height={40} className="mb-5 size-10 rounded-[10px]" />
        <h1 className="text-2xl font-semibold tracking-[-0.02em]">{mode === 'signin' ? 'Staff sign in' : 'Reset your password'}</h1>
        <p className="mt-1.5 text-sm text-ink-2">
          {mode === 'signin'
            ? 'For makerspace staff managing the printers.'
            : "We'll email you a link to choose a new password."}
        </p>
      </div>

      {!env.configured && (
        <Banner tone="warning" title="Not connected to the database">
          Sign-in needs the Supabase settings (see the README).{' '}
          <Link to="/staff?demo" className="font-medium text-ink underline">
            Open the demo instead
          </Link>
        </Banner>
      )}

      {mode === 'reset-sent' ? (
        <Banner tone="success" title="Check your email">
          If {email} belongs to a staff account, a reset link is on its way.
        </Banner>
      ) : (
        <form onSubmit={(e) => void submit(e)} className="flex flex-col gap-4" noValidate>
          <Field label="Email">
            {(p) => (
              <TextInput {...p} type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
            )}
          </Field>
          {mode === 'signin' && (
            <Field label="Password">
              {(p) => (
                <TextInput
                  {...p}
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              )}
            </Field>
          )}
          {error && (
            <p role="alert" className="text-sm font-medium text-alert">
              {error}
            </p>
          )}
          <Button type="submit" variant="primary" loading={busy} disabled={!email || (mode === 'signin' && !password)} className="mt-1 h-11">
            {mode === 'signin' ? 'Sign in' : 'Send reset link'}
          </Button>
        </form>
      )}

      <button
        type="button"
        onClick={() => {
          setError(null)
          setMode(mode === 'signin' ? 'reset' : 'signin')
        }}
        className="w-fit rounded text-sm text-ink-2 underline hover:text-ink"
      >
        {mode === 'signin' ? 'Forgot your password?' : 'Back to sign in'}
      </button>
    </main>
  )
}
