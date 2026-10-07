import { DesktopIcon, MoonIcon, SunIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { useTheme, type ThemeChoice } from '../lib/theme'

const THEME_LABEL: Record<ThemeChoice, string> = {
  system: 'Theme: matches your device',
  light: 'Theme: light',
  dark: 'Theme: dark',
}

export function ThemeButton() {
  const { choice, cycle } = useTheme()
  const Icon = choice === 'light' ? SunIcon : choice === 'dark' ? MoonIcon : DesktopIcon
  return (
    <button
      type="button"
      onClick={cycle}
      title={THEME_LABEL[choice]}
      aria-label={`${THEME_LABEL[choice]}. Change theme`}
      className="grid size-9 place-items-center rounded-full text-ink-2 transition-colors hover:bg-panel hover:text-ink"
    >
      <Icon size={18} weight="regular" />
    </button>
  )
}

/** The page masthead: name on the left, controls on the right. Same in the staff area. */
export function SiteHeader({ right, home = '/' }: { right?: ReactNode; home?: string }) {
  return (
    <header className="mx-auto flex print:hidden h-16 w-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6">
      <Link to={home} className="group flex min-w-0 items-center gap-2.5 rounded-lg">
        <img src="/icon.svg" alt="" width={28} height={28} className="size-7 shrink-0 rounded-[7px]" />
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">Makerspace Printers</span>
          <span className="block truncate text-xs text-ink-3">Ohio Northern University</span>
        </span>
      </Link>
      <div className="flex shrink-0 items-center gap-1">{right}</div>
    </header>
  )
}
