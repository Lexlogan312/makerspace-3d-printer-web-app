import { mdiPrinter3dNozzle, mdiPrinter3dNozzleOutline } from '@mdi/js'

/**
 * A 3D printer's nozzle (Phosphor, the app's icon set, has no 3D printer). Takes the same `size`
 * and `weight` as the Phosphor icons around it: outline normally, solid for 'fill' (an active tab).
 */
export function Printer3dIcon({ size = 24, weight = 'regular', className }: { size?: number; weight?: 'regular' | 'fill'; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d={weight === 'fill' ? mdiPrinter3dNozzle : mdiPrinter3dNozzleOutline} />
    </svg>
  )
}
