import { ChartBarIcon, ClockCounterClockwiseIcon, KeyIcon, PrinterIcon, SignOutIcon, SquaresFourIcon, UserCircleIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { signOut, useSession } from '../data/auth'

const NAV = [
  // The board students see, with staff extras (file names, connection problems) while signed in.
  { to: '/', label: 'Board', icon: SquaresFourIcon, end: true },
  { to: '/staff', label: 'Printers', icon: PrinterIcon, end: true },
  { to: '/staff/analytics', label: 'Analytics', icon: ChartBarIcon, end: false },
  { to: '/staff/history', label: 'History', icon: ClockCounterClockwiseIcon, end: false },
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
      <ul className="grid grid-cols-4 gap-1 sm:flex">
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

/**
 * The signed-in staff member's menu: who's signed in, Change password, and Sign out. (Exported
 * under its old name, so every place that showed a Sign out button now shows this.)
 */
export function SignOutButton() {
  const navigate = useNavigate()
  const { staff } = useSession()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  const item = 'flex h-10 w-full items-center gap-2.5 rounded-xl px-2.5 text-left text-sm text-ink hover:bg-tint-1'
  return (
    <div ref={root} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Account"
        title={staff?.email}
        onClick={() => setOpen(!open)}
        className={`grid size-10 place-items-center rounded-full transition-colors ${open ? 'bg-tint-2 text-ink' : 'text-ink-2 hover:bg-tint-1 hover:text-ink'}`}
      >
        <UserCircleIcon size={22} />
      </button>
      {open && (
        <div role="menu" aria-label="Account" className="glass bg-[var(--panel-solid)]! absolute right-0 top-full z-40 mt-2 flex w-60 flex-col rounded-2xl p-1.5">
          {staff?.email && (
            <p className="truncate border-b border-line px-2.5 pb-2.5 pt-1.5 text-xs text-ink-3" title={staff.email}>
              Signed in as
              <span className="block truncate text-sm font-medium text-ink">{staff.email}</span>
            </p>
          )}
          <div className="flex flex-col pt-1">
            {!staff?.demo && (
              <Link to="/staff/reset-password" role="menuitem" onClick={() => setOpen(false)} className={item}>
                <KeyIcon size={17} className="text-ink-2" />
                Change password
              </Link>
            )}
            <button
              type="button"
              role="menuitem"
              onClick={() => void signOut().then(() => navigate('/', { replace: true }))}
              className={item}
            >
              <SignOutIcon size={17} className="text-ink-2" />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
