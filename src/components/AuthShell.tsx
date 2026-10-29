import type { ReactNode } from 'react'
import { Link } from 'react-router'

/**
 * The frame for pages outside the board and the staff area (sign in, password reset, errors):
 * one frosted pane, centered, with the site's mark so people know where they are.
 */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string
  subtitle?: ReactNode
  children?: ReactNode
  footer?: ReactNode
}) {
  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-[26rem] flex-col justify-center gap-5 px-3 py-[max(1.5rem,env(safe-area-inset-top))] sm:px-0">
      <section className="glass glass-strong flex flex-col gap-6 rounded-[28px] p-6 sm:p-8">
        <Link to="/" className="flex w-fit items-center gap-2.5 rounded-lg">
          <img src="/icon-192.png" alt="" width={40} height={40} className="size-10 object-contain" />
          <span className="leading-tight">
            <span className="block text-sm font-semibold">Makerspace 3D Printer Dashboard</span>
            <span className="block text-xs text-ink-3">Ohio Northern University</span>
          </span>
        </Link>
        <div>
          <h1 className="text-[1.625rem] font-semibold leading-tight tracking-[-0.025em]">{title}</h1>
          {subtitle && <p className="mt-1.5 text-sm leading-relaxed text-ink-2">{subtitle}</p>}
        </div>
        {children}
      </section>
      {footer && <div className="flex justify-center text-sm text-ink-2">{footer}</div>}
    </main>
  )
}
