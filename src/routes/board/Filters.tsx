import { XIcon } from '@phosphor-icons/react'
import { Lamp } from '../../components/Lamp'
import { Swatch } from '../../components/Swatch'
import type { ColorOption, Phase, SortMode, StatusFilter } from '../../lib/printers'

const STATUS: { id: StatusFilter; label: string; lamp?: Phase }[] = [
  { id: 'available', label: 'Open', lamp: 'open' },
  { id: 'busy', label: 'Printing', lamp: 'printing' },
  { id: 'all', label: 'All' },
]

/**
 * The board's controls: which machines (a console-style segmented switch, each option wearing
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
}: {
  status: StatusFilter
  onStatus: (s: StatusFilter) => void
  counts: Record<StatusFilter, number>
  colors: ColorOption[]
  color: string | null
  onColor: (c: string | null) => void
  sort: SortMode
  onSort: (s: SortMode) => void
}) {
  return (
    <div className="sticky top-0 z-20 -mx-4 flex flex-col gap-2.5 bg-ground/85 px-4 py-3 backdrop-blur-lg backdrop-saturate-150 sm:-mx-6 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        {/* Status: a segmented control (radio group) on console steel. */}
        <div
          role="radiogroup"
          aria-label="Show printers"
          className="on-glass grid w-full shrink-0 grid-cols-3 rounded-full bg-console p-1 shadow-tile ring-1 ring-inset ring-white/[0.06] sm:w-auto"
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
                  on ? 'bg-white/[0.14] text-console-ink ring-1 ring-inset ring-white/10' : 'text-console-ink-2 hover:text-console-ink'
                }`}
              >
                {s.lamp && <Lamp phase={s.lamp} size={8} />}
                {s.label}
                <span className={`tabular text-xs ${on ? 'text-console-ink-2' : 'text-console-ink-2/80'}`}>{counts[s.id]}</span>
              </button>
            )
          })}
        </div>

        {/* Phones always sort open-first; the choice only appears where there's room. */}
        <label className="hidden shrink-0 items-center gap-2 text-sm text-ink-2 md:flex">
          Sort
          <select
            value={sort}
            onChange={(e) => onSort(e.target.value as SortMode)}
            className="h-10 rounded-full bg-panel px-3.5 text-sm font-medium text-ink shadow-tile ring-1 ring-inset ring-line"
          >
            <option value="available">Open first</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>

      {/* Filament colour: one row that scrolls sideways, fading at the edge when there's more. */}
      {colors.length > 0 && (
        <div
          role="group"
          aria-label="Filament colour"
          className="-mx-4 -my-1 flex min-w-0 gap-2 overflow-x-auto px-4 py-1 pr-10 [mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)] [scrollbar-width:none] sm:-mx-6 sm:px-6 sm:pr-12"
        >
          {colors.map((c) => {
            const on = color === c.name
            return (
              <button
                key={c.name}
                type="button"
                aria-pressed={on}
                onClick={() => onColor(on ? null : c.name)}
                className={`flex h-10 shrink-0 items-center gap-2 rounded-full pl-1.5 text-sm font-medium transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${
                  on
                    ? 'bg-console pr-2 text-console-ink shadow-tile'
                    : 'bg-panel pr-3.5 text-ink-2 shadow-tile ring-1 ring-inset ring-line hover:text-ink'
                }`}
              >
                <Swatch hex={c.hex} size={26} />
                <span className="whitespace-nowrap">{c.name}</span>
                <span className={`tabular text-xs font-normal ${on ? 'text-console-ink-2' : 'text-ink-3'}`}>{c.count}</span>
                {on && (
                  <span className="grid size-6 place-items-center rounded-full bg-white/10" aria-hidden="true">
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
