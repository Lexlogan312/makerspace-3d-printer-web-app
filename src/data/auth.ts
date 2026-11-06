import type { Session } from '@supabase/supabase-js'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export interface StaffSession {
  email: string
}

/** The signed-in staff session, kept in sync with Supabase Auth. */
export function useSession() {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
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
  }, [])

  const staff: StaffSession | null = session ? { email: session.user.email ?? 'Signed in' } : null
  return { staff, loading, userId: session?.user.id ?? null }
}

/** Whether the signed-in user is in the `admins` table (checked by the database, not the page). */
export function useIsAdmin(userId: string | null) {
  return useQuery({
    queryKey: ['is-admin', userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase.rpc('is_admin')
      if (error) throw error
      return Boolean(data)
    },
    staleTime: 5 * 60_000,
  })
}

export async function signOut() {
  await supabase.auth.signOut()
}
