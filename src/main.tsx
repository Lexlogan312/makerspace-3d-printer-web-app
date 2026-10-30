import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { LazyMotion, MotionConfig } from 'motion/react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import './index.css'
import { router } from './router'
import { markRecovery } from './lib/recovery'
import { supabase } from './lib/supabase'

// A password-reset link can land on any page: Supabase sends people to the Site URL when the
// reset page isn't on its list of allowed redirects. Wherever it lands, go to the page that sets
// the new password (Supabase has already signed them in from the link).
supabase.auth.onAuthStateChange((event) => {
  if (event !== 'PASSWORD_RECOVERY') return
  markRecovery()
  if (window.location.pathname !== '/staff/reset-password') void router.navigate('/staff/reset-password', { replace: true })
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
