import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, isRouteErrorResponse, Link, useRouteError } from 'react-router'
import { CircleNotchIcon } from '@phosphor-icons/react'
import { AuthShell } from './components/AuthShell'
import BoardPage from './routes/board/BoardPage'

// The staff area is a separate chunk, so students never download it.
const StaffLayout = lazy(() => import('./routes/staff/StaffLayout'))
const LoginPage = lazy(() => import('./routes/staff/LoginPage'))
const ResetPasswordPage = lazy(() => import('./routes/staff/ResetPasswordPage'))
const FleetPage = lazy(() => import('./routes/staff/FleetPage'))
const AnalyticsPage = lazy(() => import('./routes/staff/AnalyticsPage'))
const HistoryPage = lazy(() => import('./routes/staff/HistoryPage'))
const PosterPage = lazy(() => import('./routes/staff/PosterPage'))

function Lazy({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[100dvh] place-items-center" role="status">
          <span className="glass glass-strong flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm text-ink-2">
            <CircleNotchIcon size={16} className="animate-spin" />
            Loading
          </span>
        </div>
      }
    >
      {children}
    </Suspense>
  )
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

export const router = createBrowserRouter([
  { path: '/', element: <BoardPage />, errorElement: <ErrorPage /> },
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
      { path: 'poster', element: <Lazy><PosterPage /></Lazy> },
    ],
  },
  { path: '*', element: <ErrorPage notFound />, errorElement: <ErrorPage /> },
])
