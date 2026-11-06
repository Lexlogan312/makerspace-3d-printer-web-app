import { DesktopIcon, MoonIcon, SunIcon } from '@phosphor-icons/react'
import { useTheme, type ThemeChoice } from '../lib/theme'

const THEME_LABEL: Record<ThemeChoice, string> = {
  system: 'Theme: matches your device',
  light: 'Theme: light',
  dark: 'Theme: dark',
}

/** Cycles the theme: follow the device, light, dark. */
export function ThemeButton() {
  const { choice, cycle } = useTheme()
  const Icon = choice === 'light' ? SunIcon : choice === 'dark' ? MoonIcon : DesktopIcon
  return (
    <button
      type="button"
      onClick={cycle}
      title={THEME_LABEL[choice]}
      aria-label={`${THEME_LABEL[choice]}. Change theme`}
      className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-full transition-colors w-10 text-ink-2 hover:bg-tint-1 hover:text-ink"
    >
      <Icon size={18} weight="regular" />
    </button>
  )
}
