import { CircleNotchIcon, SignOutIcon } from '@phosphor-icons/react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router'
import { AuthShell } from '../../components/AuthShell'
import { DataModeToggle } from '../../components/DataModeToggle'
import { AppWindow, TopBar } from '../../components/AppWindow'
import { rememberDemoStaff, SignOutButton, StaffNav } from '../../components/StaffNav'
import { PageControls } from '../../components/pageControls'
import { useStaffLive } from '../../data/staffLive'
import { ThemeButton } from '../../components/SiteHeader'
import { Button } from '../../components/ui'
import { signOut, useIsAdmin, useSession } from '../../data/auth'
import { SHOW_DEMO_NOTICE } from '../../lib/env'

export default function StaffLayout() {
  const { staff, loading, userId } = useSession()
  const admin = useIsAdmin(userId)
  // Live updates for every staff page (Realtime; staff only).
  useStaffLive(admin.data === true)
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
  if (staff.demo) rememberDemoStaff()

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
      <AppWindow>
        <TopBar
          nav={<StaffNav />}
          rightOnPhones={false}
          right={
            <>
              <ThemeButton tone="ground" />
              <SignOutButton />
            </>
          }
        />
        {staff.demo && SHOW_DEMO_NOTICE && (
          <p className="rounded-2xl border border-dashed border-line-strong px-4 py-2.5 text-sm text-ink-2 print:hidden">
            <strong className="font-semibold text-ink">Demo data.</strong> Nothing here is real and changes aren't saved.
          </p>
        )}
        <main className="flex flex-col gap-5 sm:gap-6">
          <PageControls.Provider
            value={
              <>
                <ThemeButton tone="ground" />
                <SignOutButton />
              </>
            }
          >
            <Outlet />
          </PageControls.Provider>
        </main>
        <footer className="flex justify-end px-2 pb-1 text-sm print:hidden">
          <DataModeToggle />
        </footer>
      </AppWindow>
    </div>
  )
}
