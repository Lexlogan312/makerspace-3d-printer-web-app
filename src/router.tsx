import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, isRouteErrorResponse, Link, useRouteError } from 'react-router'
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
        <div className="grid min-h-[100dvh] place-items-center text-sm text-ink-3" role="status">
          Loading
        </div>
      }
    >
      {children}
    </Suspense>
  )
}

function ErrorPage() {
  const error = useRouteError()
  const notFound = isRouteErrorResponse(error) && error.status === 404
  return (
    <main className="mx-auto flex min-h-[100dvh] max-w-xl flex-col justify-center gap-4 px-6">
      <h1 className="text-2xl font-semibold tracking-[-0.02em]">{notFound ? "That page doesn't exist" : 'Something broke'}</h1>
      <p className="text-ink-2">
        {notFound ? 'The link may be old or mistyped.' : 'Reloading usually fixes it. If it keeps happening, let makerspace staff know.'}
      </p>
      <Link to="/" className="w-fit rounded-full bg-select px-4 py-2 text-sm font-medium text-select-ink">
        See the printers
      </Link>
    </main>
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
  { path: '*', element: <ErrorPage />, errorElement: <ErrorPage /> },
])
