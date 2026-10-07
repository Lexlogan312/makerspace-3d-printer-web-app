import { DesktopIcon, MoonIcon, SunIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { useTheme, type ThemeChoice } from '../lib/theme'

const THEME_LABEL: Record<ThemeChoice, string> = {
  system: 'Theme: matches your device',
  light: 'Theme: light',
  dark: 'Theme: dark',
}

const THEME_TONE = {
  glass: 'text-ink-2 hover:bg-tint-2 hover:text-ink',
  ground: 'text-ink-2 hover:bg-tint-1 hover:text-ink',
}

/** Light, dark, or follow the device. `tone` matches the surface it sits on. */
export function ThemeButton({ tone = 'glass', label = false }: { tone?: keyof typeof THEME_TONE; label?: boolean }) {
  const { choice, cycle } = useTheme()
  const Icon = choice === 'light' ? SunIcon : choice === 'dark' ? MoonIcon : DesktopIcon
  return (
    <button
      type="button"
      onClick={cycle}
      title={THEME_LABEL[choice]}
      aria-label={`${THEME_LABEL[choice]}. Change theme`}
      className={`flex h-10 shrink-0 items-center justify-center gap-2 rounded-full transition-colors ${label ? 'px-3 text-sm' : 'w-10'} ${THEME_TONE[tone]}`}
    >
      <Icon size={18} weight="regular" />
      {label && <span aria-hidden="true">{choice === 'system' ? 'Auto' : choice === 'light' ? 'Light' : 'Dark'}</span>}
    </button>
  )
}

/**
 * The frosted panel at the top of every page. No title bar: the page's own content (the
 * availability counter on the board, the tabs in the staff area) starts at the top.
 */
export function ConsoleTop({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-3 pt-[max(0.75rem,env(safe-area-inset-top))] print:hidden sm:px-6 sm:pt-6">
      <div className={`glass glass-strong overflow-hidden rounded-[28px] text-ink ${className}`}>{children}</div>
    </div>
  )
}
