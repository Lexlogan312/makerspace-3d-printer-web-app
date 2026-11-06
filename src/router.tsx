import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { AuthShell } from './components/AuthShell'
import { LoadingScreen } from './components/LoadingScreen'
import { env } from './lib/env'
import BoardPage from './routes/board/BoardPage'

// The staff area is a separate chunk, so students never download it.
const StaffLayout = lazy(() => import('./routes/staff/StaffLayout'))
const LoginPage = lazy(() => import('./routes/staff/LoginPage'))
const ResetPasswordPage = lazy(() => import('./routes/staff/ResetPasswordPage'))
const FleetPage = lazy(() => import('./routes/staff/FleetPage'))
const AnalyticsPage = lazy(() => import('./routes/staff/AnalyticsPage'))
const HistoryPage = lazy(() => import('./routes/staff/HistoryPage'))

function Lazy({ children }: { children: ReactNode }) {
  return <Suspense fallback={<LoadingScreen label="Loading" />}>{children}</Suspense>
}

function ErrorPage({ notFound: forced = false }: { notFound?: boolean }) {
  const error = useRouteError()
  const notFound = forced || (isRouteErrorResponse(error) && error.status === 404)
  return (
    <AuthShell
      title={notFound ? "That page doesn't exist" : 'Something went wrong'}
      subtitle={notFound ? 'The link may be old or mistyped.' : 'Reloading usually fixes it. If it keeps happening, let makerspace staff know.'}
    >
      <div className="flex flex-wrap gap-2">
        <Link to="/" className="inline-flex h-11 items-center rounded-full bg-select px-5 text-sm font-medium text-select-ink hover:opacity-90">
          See the printers
        </Link>
        {!notFound && (
          <button type="button" onClick={() => location.reload()} className="glass inline-flex h-11 items-center rounded-full px-5 text-sm font-medium hover:bg-raise">
            Reload
          </button>
        )}
      </div>
    </AuthShell>
  )
}

/** Shown instead of the board when the Supabase settings are missing from the build. */
function NotSetUp() {
  return (
    <AuthShell
      title="Not connected yet"
      subtitle="This site needs its Supabase settings (VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY). See the README."
    />
  )
}

export const router = createBrowserRouter([
  { path: '/', element: env.configured ? <BoardPage /> : <NotSetUp />, errorElement: <ErrorPage /> },
  { path: '/staff/login', element: <Lazy><LoginPage /></Lazy>, errorElement: <ErrorPage /> },
  { path: '/staff/reset-password', element: <Lazy><ResetPasswordPage /></Lazy>, errorElement: <ErrorPage /> },
  {
    path: '/staff',
    element: <Lazy><StaffLayout /></Lazy>,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Lazy><FleetPage /></Lazy> },
      { path: 'analytics', element: <Lazy><AnalyticsPage /></Lazy> },
      { path: 'history', element: <Lazy><HistoryPage /></Lazy> },
    ],
  },
  { path: '*', element: <ErrorPage notFound />, errorElement: <ErrorPage /> },
])
