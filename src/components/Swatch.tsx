/** A filament colour chip. Light colours get a ring so white still reads on enamel. */
export function Swatch({ hex, size = 12 }: { hex: string | null; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block shrink-0 rounded-full ring-1 ring-inset ring-black/15 dark:ring-white/20"
      style={{
        width: size,
        height: size,
        background: hex ?? 'repeating-linear-gradient(45deg, var(--line-strong) 0 2px, transparent 2px 4px)',
      }}
    />
  )
}
