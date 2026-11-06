/**
 * What a printer's error code means, from the database's printer_error_codes table (see the
 * relay repo's sql/schema.sql). data/errorCodes.ts loads the table once; until then, or for a
 * code it doesn't list, a code reads as a printer problem with its raw code as the label.
 */

/**
 * printer: the printer needs fixing · filament: ran out or stuck · loading: someone is loading
 * filament · file: the print file or job · power: lost power · canceled: someone canceled it
 */
export type ErrorCategory = 'printer' | 'filament' | 'loading' | 'file' | 'power' | 'canceled'

export interface ErrorInfo {
  code: string // '07FF-8011'
  category: ErrorCategory
  label: string // short, shown to everyone: 'Filament ran out'
  details: string | null // Bambu's full text, for staff
}

/** 0x07FF8011 -> '07FF-8011', the way Bambu writes error codes. */
export function formatErrorCode(code: number): string {
  const hex = (code >>> 0).toString(16).toUpperCase().padStart(8, '0')
  return `${hex.slice(0, 4)}-${hex.slice(4)}`
}

// Known before the table loads: a canceled print must never read as a fault.
const CANCELED: ErrorInfo = { code: '0300-400C', category: 'canceled', label: 'Print canceled', details: 'The task was canceled.' }
let known = new Map<string, ErrorInfo>([[CANCELED.code, CANCELED]])

/** Replaces the known codes (called once the table has loaded). */
export function setErrorCodes(rows: ErrorInfo[]) {
  known = new Map(rows.map((r) => [r.code.toUpperCase(), r]))
  if (!known.has(CANCELED.code)) known.set(CANCELED.code, CANCELED)
}

/** What an error code means; null for no error (0). */
export function errorInfo(code: number | null | undefined): ErrorInfo | null {
  if (!code) return null
  const text = formatErrorCode(code)
  return known.get(text) ?? { code: text, category: 'printer', label: `Printer error ${text}`, details: null }
}
