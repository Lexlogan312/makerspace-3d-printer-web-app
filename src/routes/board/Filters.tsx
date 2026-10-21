import { CameraIcon, XIcon } from '@phosphor-icons/react'
import { Lamp } from '../../components/Lamp'
import { Swatch } from '../../components/Swatch'
import type { ColorOption, Phase, SortMode, StatusFilter } from '../../lib/printers'

const STATUS: { id: StatusFilter; label: string; lamp?: Phase }[] = [
  { id: 'available', label: 'Open', lamp: 'open' },
  { id: 'busy', label: 'Printing', lamp: 'printing' },
  { id: 'all', label: 'All' },
]

/**
 * The board's controls: which machines (a frosted segmented switch, each option wearing
 * its lamp), which filament colour, and on wider screens the sort. Sticks to the top while the
 * board scrolls, so a phone never has to scroll back up to change it.
 */
export function Filters({
  status,
  onStatus,
  counts,
  colors,
  color,
  onColor,
  sort,
  onSort,
  photos,
  onPhotos,
}: {
  status: StatusFilter
  onStatus: (s: StatusFilter) => void
  counts: Record<StatusFilter, number>
  colors: ColorOption[]
  color: string | null
  onColor: (c: string | null) => void
  sort: SortMode
  onSort: (s: SortMode) => void
  /** Camera thumbnails on printing tiles (off by default: each photo is ~100 KB). */
  photos: boolean
  onPhotos: (on: boolean) => void
}) {
  return (
    <div className="glass glass-strong glass-blur sticky top-[max(0.5rem,env(safe-area-inset-top))] z-20 flex flex-col gap-2 rounded-[26px] p-2">
      <div className="flex items-center justify-between gap-2">
        {/* Status: a segmented control (radio group) on frosted glass. */}
        <div
          role="radiogroup"
          aria-label="Show printers"
          className="grid min-w-0 flex-1 grid-cols-3 rounded-full bg-tint-1 p-1 ring-1 ring-inset ring-hair sm:flex-none"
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
                className={`flex h-10 items-center justify-center gap-2 rounded-full px-3 text-sm font-medium transition-[background-color,color] duration-150 sm:px-5 ${
                  on ? 'bg-raise text-ink shadow-[0_1px_3px_rgb(15_25_35/0.16)] ring-1 ring-inset ring-hair' : 'text-ink-2 hover:text-ink'
                }`}
              >
                {s.lamp && <Lamp phase={s.lamp} size={8} />}
                {s.label}
                <span className={`tabular text-xs ${on ? 'text-ink-2' : 'text-ink-2/80'}`}>{counts[s.id]}</span>
              </button>
            )
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          aria-pressed={photos}
          onClick={() => onPhotos(!photos)}
          title={photos ? 'Hide camera photos' : 'Show camera photos of printing printers'}
          className={`flex h-12 items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors ${
            photos ? 'bg-raise text-ink shadow-[0_1px_3px_rgb(15_25_35/0.16)] ring-2 ring-inset ring-busy/70' : 'glass text-ink-2 hover:text-ink'
          }`}
        >
          <CameraIcon size={18} weight={photos ? 'fill' : 'regular'} className={photos ? 'text-busy-ink' : ''} />
          <span className="sr-only sm:not-sr-only">Photos</span>
        </button>

        {/* Phones always sort open-first; the choice only appears where there's room. */}
        <label className="hidden shrink-0 items-center gap-2 text-sm text-ink-2 md:flex">
          Sort
          <select
            value={sort}
            onChange={(e) => onSort(e.target.value as SortMode)}
            className="glass h-10 rounded-full px-3.5 text-sm font-medium text-ink"
          >
            <option value="available">Open first</option>
            <option value="name">Name</option>
          </select>
        </label>
        </div>
      </div>

      {/* Filament colour: one row that scrolls sideways, fading at the edge when there's more. */}
      {colors.length > 0 && (
        <div
          role="group"
          aria-label="Filament colour"
          className="-mx-2 -mb-2 flex min-w-0 gap-2 overflow-x-auto px-2 pb-2 pt-0.5 pr-10 [mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)] [scrollbar-width:none]"
        >
          {colors.map((c) => {
            const on = color === c.name
            return (
              <button
                key={c.name}
                type="button"
                aria-pressed={on}
                onClick={() => onColor(on ? null : c.name)}
                className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full pl-1 text-[0.8125rem] font-medium sm:h-10 sm:gap-2 sm:pl-1.5 sm:text-sm transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${
                  on
                    ? 'bg-raise pr-1.5 text-ink shadow-tile ring-2 ring-inset ring-ink/60 sm:pr-2'
                    : 'glass pr-3 text-ink-2 hover:text-ink sm:pr-3.5'
                }`}
              >
                <Swatch hex={c.hex} size={22} />
                <span className="whitespace-nowrap">{c.name}</span>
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
