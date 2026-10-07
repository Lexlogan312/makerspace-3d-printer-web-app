---
version: 1
slug: "src-routes-board-boardpage-tsx"
primary_target: "src/routes/board/BoardPage.tsx"
related_targets: ["src/routes/staff"]
---

# Surface brief: Makerspace Printers (public board + staff area)

Scope: the whole web app. The public board (`/`) is the primary surface. The staff area
(`/staff/*`: fleet, add printer, analytics, history, QR poster) uses the same world.
Mode: Operate.

Audience and job: students, mostly on phones from the QR code at the lab door. They need to
know if a printer is free, when a print finishes, and where a filament color is loaded.
Staff (not developers) manage printers and read usage.

Constraints:
- Public view hides job names.
- The publishable key only.
- Realtime updates.
- WCAG 2.1 AA target.
- Light and dark modes.

Decisions this round:
- Name: plain descriptive, "Makerspace Printers" (Ohio Northern University).
- Job names: staff-only.
- Staff on-duty hours: not in this version.

## Direction contract

THESIS: The makerspace as the dorm laundry room. Every printer is a named machine (its
physical label plays the part a washer's number plays; the lab doesn't number its printers, so
numbers aren't invented) with one big minutes-left readout, the question students already ask
of a washer. It refuses the
category's generic dashboard of status cards with coloured pills.

OWN-WORLD: Enamel-appliance panels, built from layout: a recessed control strip (name plate, lamp,
display window) over a plain body, on a soft off-white (graphite at night). Each machine
carries a dark display window with amber LED seven-segment digits, ONU orange. Green lamp for
open, steel greys elsewhere. Geist for words (tabular numerals for figures), Geist Mono for identifiers, DSEG7 only inside
readout windows. Identical tile anatomy at one scale. State shows as lamp, text and line form
(solid, dashed, struck), never colour alone. Nothing is labelled twice. Destructive staff
actions are isolated and outlined.

STORY: A student scans the door code and reads "11 open" before the page settles, sees which
machines are free and which colours they hold, spots the print finishing soonest, and walks
over or comes back at the time shown.

FIRST VIEWPORT: On a phone, no title bar: the console band starts with a counter panel where the open count is the largest thing on the screen, with "next free" when
none are open. A live dot with the last update at the end of the fleet lights. Filter chips (Open, Printing, All, plus filament colours on one scrolling row). Then the machine
tiles, two per row on a phone and four to five on desktop. Open machines come first, then
those finishing soonest. Tapping a tile opens its detail sheet.

FORM: Laundry Room Board (candidate 1 of the grounded list, chosen as the pick card). Seed
key 8091a1b9 (reproduction and the round's record in .impeccable/decisions/).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review,
the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Finished, failed and cancelled printers show as plain open (user decision 2026-10-06: no
  plate check).
- The H2C may join later.
- Accessibility target is assumed to be WCAG 2.1 AA.

## Notes from the finish review

Charts use the readout amber for single series and the heatmap. The finished/failed/cancelled
set stays blue/red/violet, because no in-world three-hue set passes the colorblind validator.
