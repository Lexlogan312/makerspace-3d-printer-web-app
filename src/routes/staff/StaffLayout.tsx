import { SignOutIcon } from '@phosphor-icons/react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router'
import { AppWindow, TopBar } from '../../components/AppWindow'
import { AuthShell } from '../../components/AuthShell'
import { LoadingScreen } from '../../components/LoadingScreen'
import { PageControls } from '../../components/pageControls'
import { StaffControls, StaffNav } from '../../components/StaffNav'
import { Button } from '../../components/ui'
import { signOut, useIsAdmin, useSession } from '../../data/auth'
import { useStaffLive } from '../../data/staffLive'

export default function StaffLayout() {
  const { staff, loading, userId } = useSession()
  const admin = useIsAdmin(userId)
  // Live updates for every staff page (Realtime; staff only).
  useStaffLive(admin.data === true)
  const location = useLocation()
  const navigate = useNavigate()

  if (loading) return <LoadingScreen label="Checking your sign-in" />
  if (!staff) return <Navigate to="/staff/login" replace state={{ from: location.pathname }} />

  const doSignOut = async () => {
    await signOut()
    navigate('/', { replace: true })
  }

  if (admin.isPending) return <LoadingScreen label="Checking your access" />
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
        <TopBar nav={<StaffNav />} rightOnPhones={false} right={<StaffControls />} />
        <main className="flex flex-col gap-5 sm:gap-6">
          <PageControls.Provider value={<StaffControls />}>
            <Outlet />
          </PageControls.Provider>
        </main>
      </AppWindow>
    </div>
  )
}
