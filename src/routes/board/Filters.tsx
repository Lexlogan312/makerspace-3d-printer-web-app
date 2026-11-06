import { CameraIcon, MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { Lamp } from '../../components/Lamp'
import { Swatch } from '../../components/Swatch'
import type { ColorOption, Phase, StatusFilter } from '../../lib/printers'

const STATUS: { id: StatusFilter; label: string; lamp?: Phase }[] = [
  { id: 'available', label: 'Open', lamp: 'open' },
  { id: 'busy', label: 'Printing', lamp: 'printing' },
  { id: 'all', label: 'All' },
]

/**
 * The board's controls: which machines (a frosted segmented switch, each option wearing
 * its lamp), the search, the Photos switch, and which filament color. Sticks to the top while the
 * board scrolls, so a phone never has to scroll back up to change it.
 */
export function Filters({
  status,
  onStatus,
  counts,
  colors,
  color,
  onColor,
  photos,
  onPhotos,
  query,
  onQuery,
}: {
  status: StatusFilter
  onStatus: (s: StatusFilter) => void
  counts: Record<StatusFilter, number>
  colors: ColorOption[]
  color: string | null
  onColor: (c: string | null) => void
  /** Camera thumbnails on printing tiles (off by default: each photo is ~100 KB). */
  photos: boolean
  onPhotos: (on: boolean) => void
  query: string
  onQuery: (q: string) => void
}) {
  // Phones keep the search behind a button so it doesn't cost a row; it stays open while it has text.
  const [searching, setSearching] = useState(false)
  const showSearch = searching || query !== ''

  // Plain at the top of the panel; frosted only while it's stuck to the top of the screen, so the
  // controls stay readable over the cards scrolling underneath.
  const bar = useRef<HTMLDivElement>(null)
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const el = bar.current
    if (!el) return
    const top = parseFloat(getComputedStyle(el).top) || 0
    const observer = new IntersectionObserver(
      ([entry]) => setStuck(entry.intersectionRatio < 1 && entry.boundingClientRect.top <= top + 1),
      { rootMargin: `-${top + 1}px 0px 0px 0px`, threshold: [1] },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={bar}
      className={`sticky top-[max(0.5rem,env(safe-area-inset-top))] z-20 -mx-1.5 -mt-1.5 flex flex-col gap-2 rounded-[20px] p-1.5 transition-[background-color,box-shadow] duration-150 ${
        stuck ? 'glass glass-strong glass-blur' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        {/* Status: a segmented control (radio group) on frosted glass. */}
        <div
          role="radiogroup"
          aria-label="Show printers"
          className="flex min-w-0 flex-1 rounded-full bg-tint-1 p-1 ring-1 ring-inset ring-hair sm:flex-none"
        >
          {STATUS.map((s) => {
            const on = status === s.id
            return (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onStatus(s.id)}
                className={`flex h-10 flex-auto items-center justify-center gap-1 whitespace-nowrap rounded-full px-1.5 text-[0.8125rem] font-medium transition-[background-color,color] duration-150 sm:gap-2 sm:px-5 sm:text-sm ${
                  on ? 'bg-raise text-ink shadow-[0_1px_3px_rgb(15_23_42/0.12)] ring-1 ring-inset ring-hair' : 'text-ink-2 hover:text-ink'
                }`}
              >
                {s.lamp && (
                  <span className="hidden sm:inline-flex">
                    <Lamp phase={s.lamp} size={8} />
                  </span>
                )}
                {s.label}
                <span className={`tabular text-xs ${on ? 'text-ink-2' : 'text-ink-2/80'}`}>{counts[s.id]}</span>
              </button>
            )
          })}
        </div>

        <div className="hidden min-w-0 flex-1 sm:block">
          <SearchField value={query} onChange={onQuery} placeholder="Search printers" />
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            aria-expanded={showSearch}
            onClick={() => {
              if (showSearch) onQuery('')
              setSearching(!showSearch)
            }}
            aria-label={showSearch ? 'Close search' : 'Search printers'}
            className={`grid size-11 place-items-center rounded-full sm:hidden ${showSearch ? 'bg-raise text-ink ring-2 ring-inset ring-ink/50' : 'glass text-ink-2'}`}
          >
            {showSearch ? <XIcon size={17} weight="bold" /> : <MagnifyingGlassIcon size={18} />}
          </button>
          <button
            type="button"
            aria-pressed={photos}
            onClick={() => onPhotos(!photos)}
            title={photos ? 'Hide camera photos' : 'Show camera photos of printing printers'}
            className={`flex h-11 items-center gap-2 rounded-full px-3 text-sm font-medium transition-colors sm:h-10 sm:px-3.5 ${
              photos ? 'bg-raise text-ink shadow-[0_1px_3px_rgb(15_23_42/0.12)] ring-2 ring-inset ring-ink/50' : 'glass text-ink-2 hover:text-ink'
            }`}
          >
            <CameraIcon size={18} weight={photos ? 'fill' : 'regular'} className={photos ? 'text-ink' : ''} />
            <span className="sr-only sm:not-sr-only">Photos</span>
          </button>
        </div>
      </div>

      {showSearch && (
        <div className="sm:hidden">
          <SearchField value={query} onChange={onQuery} placeholder="Search printers" autoFocus />
        </div>
      )}

      {/* Filament color: one row that scrolls sideways, fading at the edge when there's more. */}
      {colors.length > 0 && (
        <div
          role="group"
          aria-label="Filament color"
          className="-mx-1.5 -mb-1.5 flex min-w-0 gap-2 overflow-x-auto px-1.5 pb-1.5 pt-0.5 pr-10 [mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)] [scrollbar-width:none] lg:hidden"
        >
          {colors.map((c) => {
            const on = color === c.name
            return (
              <button
                key={c.name}
                type="button"
                aria-pressed={on}
                title={c.name}
                onClick={() => onColor(on ? null : c.name)}
                className={`relative flex h-9 shrink-0 items-center gap-1.5 rounded-full pl-1 text-[0.8125rem] font-medium sm:h-10 sm:gap-2 sm:pl-1.5 sm:text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${
                  on
                    ? 'bg-raise pr-1.5 text-ink shadow-tile ring-2 ring-inset ring-ink/60 sm:pr-2'
                    : 'glass pr-2.5 text-ink-2 hover:text-ink sm:pr-3'
                }`}
              >
                <Swatch hex={c.hex} size={22} />
                <span className="sr-only">{c.name}</span>
                <span className={`tabular text-xs font-normal ${on ? 'text-ink-2' : 'text-ink-3'}`}>{c.count}</span>
                {on && (
                  <span className="grid size-6 place-items-center rounded-full bg-tint-2" aria-hidden="true">
                    <XIcon size={12} weight="bold" />
                  </span>
                )}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

/** A search field: a recessed pill with a clear button. */
function SearchField({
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
