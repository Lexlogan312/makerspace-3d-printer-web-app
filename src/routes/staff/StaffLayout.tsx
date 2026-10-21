import { ChartBarIcon, CircleNotchIcon, SquaresFourIcon, ClockCounterClockwiseIcon, PrinterIcon, QrCodeIcon, SignOutIcon } from '@phosphor-icons/react'
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { AuthShell } from '../../components/AuthShell'
import { DataModeToggle } from '../../components/DataModeToggle'
import { ConsoleTop, ThemeButton } from '../../components/SiteHeader'
import { Button } from '../../components/ui'
import { signOut, useIsAdmin, useSession } from '../../data/auth'
import { SHOW_DEMO_NOTICE } from '../../lib/env'

const NAV = [
  // The board students see, with staff extras (file names, connection problems) while signed in.
  { to: '/', label: 'Board', icon: SquaresFourIcon, end: true },
  { to: '/staff', label: 'Printers', icon: PrinterIcon, end: true },
  { to: '/staff/analytics', label: 'Analytics', icon: ChartBarIcon, end: false },
  { to: '/staff/history', label: 'History', icon: ClockCounterClockwiseIcon, end: false },
  { to: '/staff/poster', label: 'Poster', icon: QrCodeIcon, end: false },
]

export default function StaffLayout() {
  const { staff, loading, userId } = useSession()
  const admin = useIsAdmin(userId)
  const location = useLocation()
  const navigate = useNavigate()

  if (loading) {
    return (
      <div className="grid min-h-[100dvh] place-items-center" role="status">
        <span className="glass glass-strong flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm text-ink-2">
          <CircleNotchIcon size={16} className="animate-spin" />
          Checking your sign-in
        </span>
      </div>
    )
  }
  if (!staff) return <Navigate to="/staff/login" replace state={{ from: location.pathname }} />

  const doSignOut = async () => {
    await signOut()
    navigate('/', { replace: true })
  }

  if (admin.isPending) {
    return (
      <div className="grid min-h-[100dvh] place-items-center" role="status">
        <span className="glass glass-strong flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm text-ink-2">
          <CircleNotchIcon size={16} className="animate-spin" />
          Checking your access
        </span>
      </div>
    )
  }
  if (admin.data === false || admin.isError) {
    return (
      <AuthShell
        title="This account isn't a staff account"
        subtitle={
          <>
            You're signed in as <strong className="font-medium text-ink">{staff.email}</strong>, but it isn't on the makerspace
            staff list. Ask the makerspace technician to add you.
          </>
        }
      >
        <Button variant="primary" onClick={() => void doSignOut()} icon={<SignOutIcon size={16} />} className="h-11 w-fit">
          Sign out
        </Button>
      </AuthShell>
    )
  }

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <ConsoleTop>
        <nav aria-label="Staff" className="flex items-center gap-2 p-2 sm:gap-3 sm:p-2.5">
          <ul className="grid min-w-0 flex-1 grid-cols-5 gap-1 rounded-[18px] bg-tint-1 p-1 ring-1 ring-inset ring-hair sm:inline-flex sm:flex-none sm:rounded-full">
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <li key={to} className="min-w-0">
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) =>
                    `flex h-14 flex-col items-center justify-center gap-0.5 rounded-[14px] px-1 text-xs font-medium transition-colors sm:h-10 sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:text-sm ${
                      isActive
                        ? 'bg-raise text-ink shadow-[0_1px_3px_rgb(15_25_35/0.16)] ring-1 ring-inset ring-hair'
                        : 'text-ink-2 hover:text-ink'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon size={18} weight={isActive ? 'fill' : 'regular'} className={isActive ? 'text-ink' : ''} />
                      {label}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center sm:ml-auto sm:gap-1">
            <span className="hidden max-w-[22ch] truncate px-2 text-sm text-ink-2 lg:inline">{staff.email}</span>
            <span className="hidden sm:inline-flex">
              <ThemeButton />
            </span>
            <Button variant="glass" onClick={() => void doSignOut()} icon={<SignOutIcon size={18} />} className="w-10 px-0! sm:w-auto sm:px-3!" aria-label="Sign out">
              <span className="hidden sm:inline">Sign out</span>
            </Button>
          </div>
        </nav>
      </ConsoleTop>
      {staff.demo && SHOW_DEMO_NOTICE && (
        <p className="mx-auto mt-4 w-full max-w-[1400px] px-4 text-sm text-ink-2 sm:px-6 print:hidden">
          <span className="block rounded-xl border border-dashed border-line-strong px-4 py-2.5">
            <strong className="font-semibold text-ink">Demo data.</strong> Nothing here is real and changes aren't saved.
          </span>
        </p>
      )}
      <main className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-6 px-3 py-6 sm:px-6">
        <Outlet />
      </main>
      <footer className="mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-end gap-x-3 gap-y-2 px-3 pb-8 text-sm sm:px-6 print:hidden">
        <DataModeToggle />
        <span className="sm:hidden">
          <ThemeButton tone="ground" label />
        </span>
      </footer>
    </div>
  )
}
