/** Rows as they come from Supabase (see the relay repo's docs/database.md). */

/** 'maintenance' is shown as Out of service; 'offline_permanent' as Retired (hidden from students). */
export type MaintenanceStatus = 'operational' | 'reserved' | 'maintenance' | 'offline_permanent'

export interface PrinterStatusRow {
  printer_id: string
  gcode_state: string | null
  mc_percent: number | null
  mc_remaining_time: number | null // minutes, as of last_seen
  layer_num: number | null
  total_layer_num: number | null
  nozzle_temper: number | null
  bed_temper: number | null
  wifi_signal: string | null
  is_online: boolean
  last_seen: string // ISO timestamp
  print_error: number
  /** When the relay last saved a camera photo (printing printers only; see migration 07). */
  snapshot_at?: string | null
  /** The file name of the print in progress (public, at the technician's request; migration 12). */
  job_name?: string | null
}

/** A printer as the public board sees it. */
export interface PublicPrinter {
  id: string
  label: string
  model: string
  maintenance_status: MaintenanceStatus
  /** Shown to students with Reserved or Out of service, e.g. "ENGR 1050, Tue/Thu". */
  status_note?: string | null
  filament_color: string | null
  filament_color_name: string | null
  filament_type: string | null
  status: PrinterStatusRow | null
}

/** Extra columns only staff can read. */
export interface StaffPrinter extends PublicPrinter {
  serial: string
  firmware_version: string | null
  created_at: string
  updated_at: string
  connection: {
    host: string | null
    access_code: string
    last_error: string | null
  } | null
  current_job: { job_name: string | null; started_at: string } | null
}

export interface DiscoveredPrinter {
  serial: string
  ip: string | null
  model: string | null
  dev_name: string | null
  firmware_version: string | null
  last_seen: string
}

export type JobOutcome = 'finished' | 'failed' | 'canceled' | 'unknown'

export interface PrintJob {
  id: string
  printer_id: string | null
  printer_label: string
  job_name: string | null
  started_at: string
  ended_at: string | null
  outcome: JobOutcome | null
  filament_type: string | null
  filament_color: string | null
  filament_color_name: string | null
  print_error: number
  /** When the relay last saved a camera photo (printing printers only; see migration 07). */
  snapshot_at?: string | null
}

export interface Heartbeat {
  ts: string
  printers_online: number | null
  max_push_latency_ms: number | null
}
