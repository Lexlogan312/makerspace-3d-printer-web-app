import type { Session } from '@supabase/supabase-js'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { isDemo } from '../lib/env'
import { supabase } from '../lib/supabase'

export interface StaffSession {
  email: string
  demo: boolean
}

/** The signed-in staff session, kept in sync with Supabase Auth. */
export function useSession() {
  const demo = isDemo()
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(!demo)

  useEffect(() => {
    if (demo) return
    let active = true
    void supabase.auth.getSession().then(({ data }) => {
      if (!active) return
      setSession(data.session)
      setLoading(false)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => {
      active = false
      sub.subscription.unsubscribe()
    }
  }, [demo])

  const staff: StaffSession | null = demo
    ? { email: 'demo@makerspace', demo: true }
    : session
      ? { email: session.user.email ?? 'Signed in', demo: false }
      : null
  return { staff, loading, userId: session?.user.id ?? null }
}

/** Whether the signed-in user is in the `admins` table (checked by the database, not the page). */
export function useIsAdmin(userId: string | null) {
  const demo = isDemo()
  return useQuery({
    queryKey: ['is-admin', userId],
    enabled: demo || Boolean(userId),
    queryFn: async () => {
      if (demo) return true
      const { data, error } = await supabase.rpc('is_admin')
      if (error) throw error
      return Boolean(data)
    },
    staleTime: 5 * 60_000,
  })
}

export async function signOut() {
  try {
    sessionStorage.removeItem('demo')
  } catch {
    /* ignore */
  }
  await supabase.auth.signOut()
}
