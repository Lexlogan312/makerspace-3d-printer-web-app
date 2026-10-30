// First: note an invitation or reset link before the Supabase client clears it from the address.
import './lib/authLanding'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { LazyMotion, MotionConfig } from 'motion/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import './index.css'
import { router } from './router'
import { isRecovery, markRecovery } from './lib/recovery'
import { supabase } from './lib/supabase'

// Password-reset and invitation links can land on any page (Supabase sends people to the Site URL
// unless the page is on its allowed list). Once the link has signed them in, go to the page that
// sets the password.
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'PASSWORD_RECOVERY') markRecovery()
  if (session && isRecovery() && window.location.pathname !== '/staff/reset-password') {
    void router.navigate('/staff/reset-password', { replace: true })
  }
})

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 15_000, refetchOnWindowFocus: true },
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      {/* Motion follows the visitor's reduced-motion setting everywhere. */}
      <MotionConfig reducedMotion="user">
        {/* Animation features load after first paint; tiles render instantly without them. */}
        <LazyMotion features={() => import('./lib/motionFeatures').then((mod) => mod.default)} strict>
          <RouterProvider router={router} />
        </LazyMotion>
      </MotionConfig>
    </QueryClientProvider>
  </StrictMode>,
)
