import { ChartBarIcon, ClockCounterClockwiseIcon, PrinterIcon, QrCodeIcon, SignOutIcon, SquaresFourIcon } from '@phosphor-icons/react'
import { NavLink, useNavigate } from 'react-router'
import { signOut } from '../data/auth'

const NAV = [
  // The board students see, with staff extras (file names, connection problems) while signed in.
  { to: '/', label: 'Board', icon: SquaresFourIcon, end: true },
  { to: '/staff', label: 'Printers', icon: PrinterIcon, end: true },
  { to: '/staff/analytics', label: 'Analytics', icon: ChartBarIcon, end: false },
  { to: '/staff/history', label: 'History', icon: ClockCounterClockwiseIcon, end: false },
  { to: '/staff/poster', label: 'Poster', icon: QrCodeIcon, end: false },
]

/** In the demo everyone is staff; the board only shows the tabs after someone opens the staff area. */
const DEMO_STAFF_KEY = 'demo-staff'
export function rememberDemoStaff() {
  try {
    sessionStorage.setItem(DEMO_STAFF_KEY, '1')
  } catch {
    /* the board just won't show the tabs */
  }
}
export function cameFromDemoStaff() {
  try {
    return sessionStorage.getItem(DEMO_STAFF_KEY) === '1'
  } catch {
    return false
  }
}

/** The staff tabs, shown in the top bar on every page (the board included) while signed in as staff. */
export function StaffNav() {
  return (
    <nav aria-label="Staff">
      <ul className="grid grid-cols-5 gap-1 sm:flex">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <li key={to} className="min-w-0">
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex h-12 flex-col items-center justify-center gap-0.5 rounded-[18px] px-1 text-[0.6875rem] font-medium transition-colors sm:h-10 sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:text-sm ${
                  isActive ? 'bg-select text-select-ink' : 'text-ink-2 hover:bg-tint-1 hover:text-ink'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} weight={isActive ? 'fill' : 'regular'} />
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Sign out, then land on the public board. */
export function SignOutButton() {
  const navigate = useNavigate()
  return (
    <button
      type="button"
      onClick={() => void signOut().then(() => navigate('/', { replace: true }))}
      aria-label="Sign out"
      className="flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-ink-2 hover:bg-tint-1 hover:text-ink"
    >
      <SignOutIcon size={18} />
      <span className="hidden sm:inline">Sign out</span>
    </button>
  )
}
