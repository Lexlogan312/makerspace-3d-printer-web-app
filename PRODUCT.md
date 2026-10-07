# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + Tailwind CSS, hosted on Vercel (from the project proposal). Data comes from
Supabase through `supabase-js`: the public dashboard uses the publishable (anon) key and
Supabase Realtime for live updates; the admin side signs in with Supabase Auth. The backend
relay lives in a separate repo (`~/PycharmProjects/Makerspace Printer Relay`) and is not part
of this codebase.

## Users

- **Students (primary).** People using the ONU Makerspace in the James Lehr Kennedy
  Engineering Building. They check on a phone (QR codes posted in the lab) or a laptop,
  usually before walking over, to answer: is a printer free, when will my print finish, and
  which filament color is loaded where.
- **Makerspace staff.** Technician Ethan Williams and the student staff, who take over
  long-term maintenance. They mark printers for maintenance, add, rename or retire printers,
  fix connection problems, and review usage analytics. They are not developers.

## Product Purpose

A real-time, mobile-friendly view of every 3D printer in the makerspace, so nobody has to
walk to the lab to find an open printer or check on a print. It shows which printers are
free, each active print's progress, time remaining and estimated finish, maintenance status,
and the loaded filament, with each printer shown under its physical label in the lab.

Success, from the project proposal:
- A printer's change shows on the dashboard within 10 seconds.
- The data pipeline stays up more than 95% of the time.
- A live demonstration of all printers, signed off by Dr. Farha Jahan (faculty mentor) and
  Ethan Williams.

## Positioning

Live data comes straight from each printer over an isolated local network. A Raspberry Pi
relay reads the printers and writes to Supabase, and the printers themselves never touch the
internet. Students need no account and no Bambu app. Printers appear under the makerspace's
own names, matching the labels on the machines.

## Operating Context

- **Fleet:** 20 Bambu Lab A1 printers. A Bambu H2C may be added later (undecided). The system
  is built to scale as printers are added.
- **Printer names:** printers have playful names that match their physical labels (e.g.
  "Fred Printstone", "Printosaurus Rex", "I ATE 9 >:)"). They are stored exactly as staff type them.
- **Hours:** the makerspace is accessible 24 hours a day; the technician is not always present.
- **Filament:** almost all Elegoo PLA. Colors are reported as hex and grouped under Elegoo's
  color names (Black, Sky Blue, Sea Green…); other types (PETG, TPU) are possible.
- **Statuses:** a printer reports idle, preparing, printing, paused, finished, failed or
  cancelled, or it is offline.
- **"Finished" doesn't mean free.** The A1 can't tell whether the print has been taken off the
  plate, so a finished printer may still be occupied.
- **Maintenance:** staff set each printer to operational, maintenance, or permanently retired.
- **Updates:** live (Realtime), typically a few seconds behind the printer.
- **Evaluation:** the project is an Honors project (HONR 3971), presented at the Honors Happy
  Hootenanny.

## Capabilities and Constraints

- **Public data, readable without login:**
  - `printers`: label, model, maintenance status, loaded filament color, color name and type
  - `printer_status`: state, progress %, minutes remaining, layer, temperatures, online
    flag, last seen (no job name; the current job is staff-only, read from `print_jobs`)
  - The estimated finish time is computed as `last_seen + mc_remaining_time`.
- **Staff-only data (Supabase Auth + `admins` table):**
  - printer access codes and connection errors (`printer_connections`)
  - unregistered printers seen on the network (`discovered_printers`)
  - print history (`print_jobs`, `printer_events`)
  - relay uptime and latency
  - analytics views: utilization, busy hours, jobs, filament usage, reliability, uptime.
    All stats use full 24-hour days in America/New_York.
- **Staff management actions (until now done in Supabase directly):** add a printer (serial,
  label, access code); rename; set maintenance; retire. Retiring keeps the printer's history,
  while deleting it erases that history.
- **Constraints:**
  - The public dashboard is read-only and needs no student login.
  - The secret key is never used in the frontend.
  - The relay never controls printers, and the dashboard doesn't either.
- **Decided (2026-10-05):**
  - Name: plain and descriptive, "Makerspace Printers" (Ohio Northern University). No brand
    name. The folder is still called `polar-plate`.
  - Job names are staff-only. The public view never shows what a printer is printing, and the
    job name is removed from the public `printer_status` table, not just hidden.
  - Staff on-duty hours are not part of this version.
- **Decided (2026-10-06):**
  - Finished, failed and cancelled printers show as plain open. No "check the plate" state.
  - No title bar; the live status sits in the console band and the theme switch in the footer.
- **Open decisions:**
  - Whether to include the H2C.
  - No wall display or kiosk is planned. If one is added, it's a new viewing context.

## Brand Commitments

- Some ONU branding may be used (Ohio Northern University, Polar Bears), but there are no
  strict brand requirements. The identity is otherwise open.
- The printers' names are part of the makerspace's culture. Show them as written.

## Evidence on Hand

- **Live data:** the production Supabase project, with 20 printers. Print history and
  heartbeats have been recorded since 2026-10-03.
- **Backend:** schema and analytics view definitions in the relay repo, in `sql/` and
  `docs/database.md`.
- **Proposal:** `~/Desktop/ONU Classes/Junior 2026-27/Fall/HONR 3971 Honors Project I/`
  (project proposal PDF).
- **Absent:** there are no user research, testimonials, usage statistics, logos or
  photography yet. Don't invent them.

## Product Principles

1. **Answer "can I print right now, and where?" in seconds, from a phone.** Everything else is secondary.
2. **Show what's true, including what isn't known.** Show offline printers and stale data
   rather than implying certainty.
3. **Public by default, private where it matters.** Students need no login. Access codes,
   print history and anything that could identify a student stay staff-only.
4. **Handoff-ready.** Staff who aren't developers must be able to run and update the system
   without help.
5. **Match the physical lab.** Printer names, statuses and filament colors should line up
   with what someone sees standing in the room.

## Accessibility & Inclusion

No specific standard has been confirmed yet (open decision). It's a public, campus-wide tool
used on phones, so a recognized target such as WCAG 2.1 AA should be chosen before launch.
