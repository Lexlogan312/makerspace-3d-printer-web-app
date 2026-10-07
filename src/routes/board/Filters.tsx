import { CheckIcon } from '@phosphor-icons/react'
import { Swatch } from '../../components/Swatch'
import type { ColorOption, SortMode, StatusFilter } from '../../lib/printers'

const STATUS: { id: StatusFilter; label: string }[] = [
  { id: 'available', label: 'Open' },
  { id: 'busy', label: 'Printing' },
  { id: 'all', label: 'All' },
]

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
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
        {/* Status: a segmented control (radio group). */}
        <div role="radiogroup" aria-label="Show printers" className="grid shrink-0 grid-cols-3 rounded-full bg-panel p-1 shadow-tile ring-1 ring-line">
          {STATUS.map((s) => {
            const on = status === s.id
            return (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onStatus(s.id)}
                className={`flex h-9 items-center justify-center gap-1.5 rounded-full px-4 text-sm font-medium transition-colors ${
                  on ? 'bg-select text-select-ink' : 'text-ink-2 hover:text-ink'
                }`}
              >
                {s.label}
                <span className={`tabular text-xs ${on ? 'opacity-70' : 'text-ink-3'}`}>{counts[s.id]}</span>
              </button>
            )
          })}
        </div>

        {/* Filament colour: chips that scroll sideways on a phone. */}
        {colors.length > 0 && (
          <div role="group" aria-label="Filament colour" className="-mx-4 flex min-w-0 gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:px-0 sm:pb-0">
            {colors.map((c) => {
              const on = color === c.name
              return (
                <button
                  key={c.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => onColor(on ? null : c.name)}
                  className={`flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-sm transition-colors ${
                    on ? 'bg-select text-select-ink' : 'bg-panel text-ink-2 ring-1 ring-line hover:text-ink'
                  }`}
                >
                  {on ? <CheckIcon size={14} weight="bold" /> : <Swatch hex={c.hex} />}
                  <span className="whitespace-nowrap">{c.name}</span>
                  <span className={`tabular text-xs ${on ? 'opacity-70' : 'text-ink-3'}`}>{c.count}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Phones always sort open-first; the choice only appears where there's room. */}
      <label className="hidden shrink-0 items-center gap-2 text-sm text-ink-2 md:flex">
        Sort
        <select
          value={sort}
          onChange={(e) => onSort(e.target.value as SortMode)}
          className="h-9 rounded-full bg-panel px-3 text-sm text-ink ring-1 ring-line"
        >
          <option value="available">Open first</option>
          <option value="name">Name</option>
        </select>
      </label>
    </div>
  )
}
