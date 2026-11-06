import { setErrorCodes, type ErrorInfo } from '../lib/errors'
import { supabase } from '../lib/supabase'

let loading: Promise<void> | null = null

/**
 * Loads what each printer error code means, once per visit (the list only changes when someone
 * edits the database). The board and staff pages wait for it before showing printers, so a
 * printer with an error never flashes its raw code. If it fails, errors show their raw codes.
 */
export function loadErrorCodes(): Promise<void> {
  loading ??= (async () => {
    const { data, error } = await supabase.from('printer_error_codes').select('code,category,label,details')
    if (error) {
      loading = null // try again on the next refresh
      return
    }
    setErrorCodes((data ?? []) as ErrorInfo[])
  })()
  return loading
}
