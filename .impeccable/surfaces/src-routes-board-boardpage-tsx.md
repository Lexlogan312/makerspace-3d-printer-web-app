---
version: 1
slug: "src-routes-board-boardpage-tsx"
primary_target: "src/routes/board/BoardPage.tsx"
related_targets: ["src/routes/staff"]
---

# Surface brief: Makerspace Printers (public board + staff area)

Scope: the whole web app. The public board (`/`) is the primary surface. The staff area
(`/staff/*`: printers, analytics, history, poster) uses the same world, and links to the board.
Mode: Operate.

Audience and job: students, mostly on phones from the QR code at the lab door. They need to
know if a printer is free, when one frees up, when their print finishes, and which filament is
loaded where. Staff (not developers) manage printers, read usage, and use the same board with
staff extras (file names, connection problems).

Constraints:
- Job names only for signed-in staff; the publishable key only.
- Realtime updates; WCAG 2.1 AA; light and dark as true opposites.
- Decisions (2026-10-18): seven-segment readouts retired; a printing tile leads with big time
  left ("34 min"); staff see the same board plus file names and connection problems.

## Direction contract

THESIS: A calm glass board that answers "is one free, and if not, when?" in one glance. It
refuses both the status-card-with-coloured-pill grid and the instrument costume: no LED digits,
no dials, the numbers set large in the UI face.

OWN-WORLD: Frosted glass panes over a soft, faint aurora (green, amber, blue). Geist for
everything, tabular figures, one big number per card. Colour only for state: green open, amber
printing, red needs attention, grey unavailable, each with an AA "ink" for text. Thin rounded
progress lines. Hairline-edged panes, 20px corners, pill controls.

STORY: A student opens the board, reads "7 of 20 open", sees in the timeline that three more
free up within the hour, filters by colour, taps a printer and watches its live photo.

FIRST VIEWPORT: On a phone: the overview pane (big open count with "of 20 printers open", a
segmented fleet bar with counts, and the freeing-up timeline with the next two printers as
tappable rows), then the sticky filter bar, then two-column printer cards. Desktop: count and
fleet bar left, timeline and next three right; five cards per row below.

FORM: Pinned by the user (glassmorphism, clean, modern, minimalist), so no roll this round;
signature move: the "freeing up" timeline, each printing printer placed at its finish time
along the next hours.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
