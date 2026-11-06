/**
 * Elegoo PLA colors, mirrored from the relay (relay/status.py FILAMENT_COLORS) so analytics
 * can draw a swatch for a color name. Keep the two lists in step when adding colors.
 */
export const FILAMENT_COLORS: Record<string, string> = {
  Black: '#000000',
  White: '#FFFFFF',
  Gray: '#8F949B',
  'Space Gray': '#7E7E7E',
  Translucent: '#FDFCF1',
  Red: '#EA140E',
  Orange: '#FD7C18',
  Yellow: '#FBEC07',
  'Neon Green': '#08E327',
  'Sea Green': '#08B690',
  'Sky Blue': '#32D0EC',
  'Dark Blue': '#2240AF',
  Purple: '#603BA0',
  Pink: '#F9B0BD',
  Brown: '#9E6A4B',
  'Copper Filled': '#895837',
  'Wood Color': '#B19870',
  Beige: '#F4E0B8',
}

/** "White PLA", "White" or "PLA"; null when neither is known. */
export function filamentName(color: string | null, type: string | null): string | null {
  return [color, type].filter(Boolean).join(' ') || null
}
