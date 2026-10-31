import { CircleNotchIcon, WarningCircleIcon, CheckCircleIcon, InfoIcon, XIcon } from '@phosphor-icons/react'
import { PageControls } from './pageControls'
import { useContext, useEffect, useId, useRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'

/*
  Staff-area controls. Corner rule: cards 20px, dialogs 24px, insets 12px, inputs 10px,
  buttons and chips fully round. One vocabulary everywhere.
*/

type Variant = 'primary' | 'secondary' | 'quiet' | 'glass' | 'danger'

const VARIANT: Record<Variant, string> = {
  primary: 'bg-select text-select-ink hover:opacity-90',
  secondary: 'glass text-ink hover:bg-raise',
  quiet: 'text-ink-2 hover:bg-panel-2 hover:text-ink',
  // Quiet controls that sit on glass.
  glass: 'text-ink-2 hover:bg-tint-2 hover:text-ink',
  // Destructive actions stay outlined until someone means it.
  danger: 'text-alert-ink ring-1 ring-alert/60 hover:bg-alert hover:text-white focus-visible:bg-alert focus-visible:text-white',
}

export function Button({
  variant = 'secondary',
  loading = false,
  icon,
  children,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; loading?: boolean; icon?: ReactNode }) {
  return (
    <button
      type="button"
      {...rest}
      disabled={rest.disabled || loading}
      className={`inline-flex h-10 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-medium transition-[background-color,color,opacity,transform] duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT[variant]} ${className}`}
    >
      {loading ? <CircleNotchIcon size={16} className="shrink-0 animate-spin" /> : icon ? <span className="flex shrink-0">{icon}</span> : null}
      {children}
    </button>
  )
}

export function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string
  hint?: ReactNode
  error?: string | null
  children: (props: { id: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean }) => ReactNode
}) {
  const id = useId()
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const describedBy = [hint ? hintId : null, error ? errorId : null].filter(Boolean).join(' ') || undefined
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      {children({ id, 'aria-describedby': describedBy, 'aria-invalid': error ? true : undefined })}
      {hint && !error && (
        <p id={hintId} className="text-[0.8125rem] leading-snug text-ink-3">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="flex items-start gap-1.5 text-[0.8125rem] font-medium leading-snug text-alert-ink">
          <WarningCircleIcon size={16} weight="fill" className="mt-px shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

const control =
  'h-11 w-full rounded-[10px] bg-panel-2 px-3 text-[0.9375rem] text-ink ring-1 ring-line-strong placeholder:text-ink-3 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)] aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-alert'

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${control} ${props.className ?? ''}`} />
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${control} h-auto min-h-24 resize-y py-2.5 leading-snug ${props.className ?? ''}`} />
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${control} pr-8 ${props.className ?? ''}`} />
}

type BannerTone = 'info' | 'warning' | 'error' | 'success'

export function Banner({
  tone = 'info',
  title,
  children,
  action,
  inset = false,
}: {
  tone?: BannerTone
  title?: string
  children?: ReactNode
  action?: ReactNode
  /** Inside another pane: a tinted callout instead of a pane of its own. */
  inset?: boolean
}) {
  const Icon = tone === 'success' ? CheckCircleIcon : tone === 'info' ? InfoIcon : WarningCircleIcon
  const color = tone === 'error' ? 'text-alert-ink' : tone === 'warning' ? 'text-ink' : tone === 'success' ? 'text-open-ink' : 'text-ink-3'
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-3 p-4 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center ${
        inset ? 'rounded-[16px] bg-tint-1 ring-1 ring-inset ring-hair' : 'glass rounded-[var(--radius-tile)]'
      }`}
    >
      <Icon size={22} weight="fill" className={`shrink-0 ${color}`} />
      <div className="min-w-0 text-sm leading-relaxed text-ink-2">
        {title && <p className="font-semibold text-ink">{title}</p>}
        {children}
      </div>
      {action && <div className="col-start-2 sm:col-start-auto">{action}</div>}
    </div>
  )
}

/** Centered native dialog for staff forms (focus trap and Escape come from the browser). */
export function Dialog({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} className="panel-dialog" aria-labelledby="dialog-title" onClose={onClose}>
      <div className="flex max-h-[calc(100dvh-32px)] flex-col overflow-y-auto glass glass-strong glass-blur rounded-[24px] p-5 sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-3">
          <h2 id="dialog-title" className="min-w-0 text-xl font-semibold leading-tight tracking-[-0.02em] [overflow-wrap:anywhere]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mr-1 -mt-1 grid size-9 shrink-0 place-items-center rounded-full bg-tint-1 text-ink-2 hover:bg-tint-2 hover:text-ink"
          >
            <XIcon size={18} />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

export function PageTitle({ title, children }: { title: string; children?: ReactNode }) {
  // On phones the theme and sign-out sit at the end of this row (the top bar holds them on wide screens).
  const controls = useContext(PageControls)
  return (
    <div className="flex min-h-9 flex-col gap-3 px-1.5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-1">
        <h1 className="text-xs font-semibold uppercase tracking-[0.08em] text-ink-3">{title}</h1>
        {controls && <div className="-my-1 -mr-1.5 flex shrink-0 items-center lg:hidden">{controls}</div>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  )
}
