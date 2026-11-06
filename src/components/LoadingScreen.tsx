import { CircleNotchIcon } from '@phosphor-icons/react'

/** A whole-page wait: a small frosted pill with a spinner, centered. */
export function LoadingScreen({ label }: { label: string }) {
  return (
    <div className="grid min-h-[100dvh] place-items-center" role="status">
      <span className="glass glass-strong flex items-center gap-2.5 rounded-full px-4 py-2.5 text-sm text-ink-2">
        <CircleNotchIcon size={16} className="animate-spin" />
        {label}
      </span>
    </div>
  )
}
