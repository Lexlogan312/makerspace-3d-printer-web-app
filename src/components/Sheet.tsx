import { XIcon } from '@phosphor-icons/react'
import { useEffect, useRef, type ReactNode } from 'react'

/**
 * A native <dialog> shown as a bottom sheet on phones and a side drawer from tablet width up.
 * The browser handles focus trapping, Escape, and the backdrop.
 */
export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: ReactNode
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose() // backdrop click
      }}
    >
      <div tabIndex={-1} autoFocus className="sheet-body flex max-h-[88dvh] outline-none flex-col glass glass-strong glass-blur rounded-t-[28px] md:h-full md:max-h-none md:rounded-none md:rounded-l-[28px]">
        <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-line-strong md:hidden" aria-hidden="true" />
        <div className="flex items-start justify-between gap-3 px-5 pb-2 pt-4 md:pt-6">
          <h2 id="sheet-title" className="min-w-0 text-xl font-semibold leading-tight tracking-[-0.02em] [overflow-wrap:anywhere]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-9 shrink-0 place-items-center rounded-full bg-panel-2 text-ink-2 hover:text-ink"
          >
            <XIcon size={18} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">{children}</div>
      </div>
    </dialog>
  )
}
