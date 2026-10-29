import { ArrowLeftIcon } from '@phosphor-icons/react'
import { useState, type FormEvent } from 'react'
import { AuthShell } from '../../components/AuthShell'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'
import { Banner, Button, Field, TextInput } from '../../components/ui'
import { useSession } from '../../data/auth'
import { env, isDemo } from '../../lib/env'
import { supabase } from '../../lib/supabase'

export default function LoginPage() {
  const { staff } = useSession()
  const navigate = useNavigate()
  const location = useLocation()
  // After signing in, staff land on the board (with the staff tabs), unless they were sent here from a staff page.
  const from = (location.state as { from?: string } | null)?.from ?? '/'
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
    <AuthShell
      title={mode === 'signin' ? 'Staff sign in' : 'Reset your password'}
      subtitle={mode === 'signin' ? undefined : "We'll email you a link to choose a new password."}
      footer={
        <Link to="/" className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 hover:bg-tint-1 hover:text-ink">
          <ArrowLeftIcon size={14} />
          Back to the printers
        </Link>
      }
    >
      {!env.configured && (
        <Banner inset tone="warning" title="Not connected to the database">
          Sign-in needs the Supabase settings (see the README).{' '}
          <Link to="/staff?demo" className="font-medium text-ink underline">
            Open the demo instead
          </Link>
        </Banner>
      )}

      {mode === 'reset-sent' ? (
        <Banner inset tone="success" title="Check your email">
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
            <p role="alert" className="text-sm font-medium text-alert-ink">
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
        className="-mt-2 w-fit self-center rounded text-sm text-ink-2 underline underline-offset-4 hover:text-ink"
      >
        {mode === 'signin' ? 'Forgot your password?' : 'Back to sign in'}
      </button>
    </AuthShell>
  )
}
