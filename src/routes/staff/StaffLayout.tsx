import { ChartBarIcon, ClockCounterClockwiseIcon, PrinterIcon, QrCodeIcon, SignOutIcon } from '@phosphor-icons/react'
import { Navigate, NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import { SiteHeader, ThemeButton } from '../../components/SiteHeader'
import { Button } from '../../components/ui'
import { signOut, useIsAdmin, useSession } from '../../data/auth'

const NAV = [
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
    return <div className="grid min-h-[100dvh] place-items-center text-sm text-ink-3" role="status">Checking your sign-in</div>
  }
  if (!staff) return <Navigate to="/staff/login" replace state={{ from: location.pathname }} />

  const doSignOut = async () => {
    await signOut()
    navigate('/', { replace: true })
  }

  if (admin.isPending) {
    return <div className="grid min-h-[100dvh] place-items-center text-sm text-ink-3" role="status">Checking your access</div>
  }
  if (admin.data === false || admin.isError) {
    return (
      <main className="mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center gap-4 px-6">
        <h1 className="text-2xl font-semibold tracking-[-0.02em]">This account isn't a staff account</h1>
        <p className="text-ink-2">
          You're signed in as <strong className="text-ink">{staff.email}</strong>, but it isn't on the makerspace staff
          list. Ask the makerspace technician to add you.
        </p>
        <Button variant="primary" onClick={() => void doSignOut()} icon={<SignOutIcon size={16} />} className="w-fit">
          Sign out
        </Button>
      </main>
    )
  }

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <SiteHeader
        home="/staff"
        right={
          <>
            <span className="hidden max-w-[18ch] truncate px-2 text-sm text-ink-3 md:inline">{staff.email}</span>
            <ThemeButton />
            <Button variant="quiet" onClick={() => void doSignOut()} icon={<SignOutIcon size={16} />} className="px-3">
              <span className="hidden sm:inline">Sign out</span>
            </Button>
          </>
        }
      />
      <nav aria-label="Staff" className="mx-auto w-full print:hidden max-w-[1400px] px-4 sm:px-6">
        <ul className="grid grid-cols-4 border-b border-line pb-px sm:-mx-1 sm:flex sm:gap-1">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <li key={to} className="min-w-0 sm:shrink-0">
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `relative flex h-14 flex-col items-center justify-center gap-0.5 rounded-t-lg px-1 text-xs font-medium transition-colors sm:h-11 sm:flex-row sm:gap-2 sm:px-3 sm:text-sm ${
                    isActive
                      ? 'text-ink after:absolute after:inset-x-3 after:-bottom-px after:h-[2px] after:rounded-full after:bg-led'
                      : 'text-ink-3 hover:text-ink'
                  }`
                }
              >
                <Icon size={18} />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {staff.demo && (
        <p className="mx-auto mt-4 w-full max-w-[1400px] px-4 text-sm text-ink-2 sm:px-6 print:hidden">
          <span className="block rounded-xl border border-dashed border-busy/60 px-4 py-2.5">
            <strong className="font-semibold text-ink">Demo data.</strong> Nothing here is real and changes aren't saved.
          </span>
        </p>
      )}
      <main className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
        <Outlet />
      </main>
    </div>
  )
}
