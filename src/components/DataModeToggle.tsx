import { DatabaseIcon, FlaskIcon } from '@phosphor-icons/react'
import { env, isDemo } from '../lib/env'

/**
 * Switch between the printers' real data and the synthetic demo (for presentations and
 * training). Reloads the page in the other mode via ?live / ?demo, which the app already
 * understands. Live is unavailable until the Supabase settings are configured.
 */
export function DataModeToggle() {
  const demo = isDemo()
  const go = (mode: 'live' | 'demo') => {
    if ((mode === 'demo') === demo) return
    const url = new URL(window.location.href)
    url.searchParams.delete('demo')
    url.searchParams.delete('live')
    url.searchParams.delete('printer')
    url.searchParams.set(mode, '')
    window.location.assign(url.toString().replace(/=(&|$)/g, '$1'))
  }
  const options = [
    { id: 'live' as const, label: 'Live', icon: DatabaseIcon, on: !demo, disabled: !env.configured },
    { id: 'demo' as const, label: 'Demo', icon: FlaskIcon, on: demo, disabled: false },
  ]
  return (
    <div role="radiogroup" aria-label="Data shown" className="flex items-center gap-2">
      <span className="text-ink-3">Data</span>
      <div className="grid grid-cols-2 rounded-full bg-tint-1 p-1 ring-1 ring-inset ring-hair">
        {options.map(({ id, label, icon: Icon, on, disabled }) => (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={on}
            disabled={disabled}
            onClick={() => go(id)}
            title={disabled ? 'Live data needs the Supabase settings (see the README)' : undefined}
            className={`flex h-8 items-center justify-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
              on ? 'bg-raise text-ink shadow-[0_1px_3px_rgb(15_25_35/0.16)] ring-1 ring-inset ring-hair' : 'text-ink-2 enabled:hover:text-ink'
            }`}
          >
            <Icon size={14} weight={on ? 'fill' : 'regular'} className={on && id === 'demo' ? 'text-busy-ink' : on ? 'text-open' : ''} />
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
