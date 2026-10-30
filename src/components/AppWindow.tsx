import { MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'

/**
 * The page frame: a centered column over the backdrop. Panels float straight on the backdrop; there
 * is no outer window, so glass never sits on glass.
 */
export function AppWindow({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-3 pb-8 pt-[max(0.75rem,env(safe-area-inset-top))] sm:gap-5 sm:px-6 sm:pt-6 lg:px-10 lg:pt-8">
      {children}
    </div>
  )
}

/**
 * The bar at the top of staff pages and of the board while signed in as staff: the staff tabs, an
 * optional status, and the controls on the right. On phones the tabs drop to their own row under
 * the status and controls. The public board gets only the controls, in the same corner.
 */
export function TopBar({
  nav,
  status,
  right,
  rightOnPhones = true,
}: {
  nav?: ReactNode
  status?: ReactNode
  right?: ReactNode
  /** False when the page puts the controls somewhere else on phones (the board's summary card). */
  rightOnPhones?: boolean
}) {
  // Without tabs (the public board) there's nothing to frame: just the controls, top right, where
  // the staff bar keeps them too.
  if (!nav && !status) return <div className="-my-1 flex justify-end gap-0.5 print:hidden sm:-my-2">{right}</div>
  return (
    <header className="glass glass-strong glass-blur relative z-30 flex flex-col gap-1.5 rounded-[24px] p-1.5 print:hidden lg:flex-row lg:items-center lg:gap-3 lg:rounded-full">
      <div className={`min-w-0 items-center justify-between gap-2 lg:contents ${rightOnPhones || status ? 'flex' : 'hidden'}`}>
        <div className={`min-w-0 pl-3 lg:order-2 lg:flex-1 ${nav ? 'lg:flex lg:justify-end lg:pl-0' : ''}`}>{status}</div>
        <div className="flex shrink-0 items-center gap-0.5 lg:order-3">{right}</div>
      </div>
      {nav && <div className="min-w-0 lg:order-1">{nav}</div>}
    </header>
  )
}

/** A search field: a recessed pill with a clear button. */
export function SearchField({
  value,
  onChange,
  placeholder,
  className = '',
  autoFocus = false,
}: {
  value: string
  onChange: (v: string) => void
  placeholder: string
  className?: string
  autoFocus?: boolean
}) {
  return (
    <label className={`flex h-10 items-center gap-2.5 rounded-full bg-tint-1 px-3.5 text-ink-3 ring-1 ring-inset ring-hair focus-within:ring-2 focus-within:ring-ink/50 ${className}`}>
      <MagnifyingGlassIcon size={17} className="shrink-0" />
      <span className="sr-only">{placeholder}</span>
      <input
        type="search"
        autoFocus={autoFocus}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-3 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button type="button" onClick={() => onChange('')} aria-label="Clear search" className="grid size-6 place-items-center rounded-full bg-tint-2 text-ink-2 hover:text-ink">
          <XIcon size={12} weight="bold" />
        </button>
      )}
    </label>
  )
}

/** A glass panel with a small title and an optional action on the right. */
export function Panel({
  title,
  action,
  children,
  className = '',
  as: Tag = 'section',
}: {
  title?: ReactNode
  action?: ReactNode
  children: ReactNode
  className?: string
  as?: 'section' | 'div'
}) {
  return (
    <Tag className={`glass flex min-w-0 flex-col gap-4 rounded-[24px] p-4 sm:p-5 ${className}`}>
      {(title || action) && (
        <div className="flex min-h-8 items-center justify-between gap-3">
          {title && <h2 className="shrink-0 text-xs font-semibold uppercase tracking-[0.08em] text-ink-3">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </Tag>
  )
}
