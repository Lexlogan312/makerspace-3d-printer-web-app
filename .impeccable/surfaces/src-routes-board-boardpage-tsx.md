---
version: 2
slug: "src-routes-board-boardpage-tsx"
primary_target: "src/routes/board/BoardPage.tsx"
related_targets: ["src/routes/staff", "src/components/AppWindow.tsx", "src/components/StaffNav.tsx", "src/components/PrinterTile.tsx"]
---

# Surface brief: Makerspace Printers (public board + staff area)

Scope: the whole web app. The public board (`/`) is the primary surface. The staff area
(`/staff/*`: printers, analytics, history, poster) shares the same frame and the same top bar.
Mode: Operate.

Audience and job: students, mostly on phones from the QR code at the lab door. They need to
know if a printer is free, when one frees up, when their print finishes, and which filament is
loaded where. Staff (not developers) manage printers, read usage, and use the board with staff
extras (file names, connection problems).

Constraints:
- Job names only for signed-in staff; the publishable key only.
- Realtime updates; WCAG 2.1 AA; light and dark as true opposites.
- Decisions (2026-10-20): full redesign from a user-supplied reference (glass dashboard, no
  sidebar). Printers stay a card grid. Printing cards lead with big time left ("34 min").
- Decisions (later, 2026-10-20): the warm orange world (peach backdrop, orange ribbons, outer
  window) is retired for a neutral modern glass world. ONU orange is now only the printing state.
  One shared top bar carries the staff tabs on every page. The printer card has one anatomy.

## Direction contract

THESIS: The makerspace's printers as a calm, modern, glanceable dashboard: frosted panels
floating on a cool neutral field, one shared glass top bar, summary cards, the fleet as a grid of
identically built cards, and a schedule of what finishes next. It refuses the instrument costume
(no LED digits) and the grey admin grid.

OWN-WORLD: A cool neutral backdrop drawn in CSS (pale grey gradient, two faint cool glows), no
outer window, no decorative motif. Frosted white panels with a lit inset edge and soft slate
shadows sit directly on it; blur only on surfaces with content moving behind (top bar, sticky
filters, sheets, dialogs). Geist with tabular figures, small uppercase panel titles. Colour for
state only: green open, ONU orange printing, red attention, cool grey unavailable; each with a
darker ink for text. Dark mode: true neutral near-black.

SHARED NAV: One glass top bar on every page, the board included: live status, theme, and
sign-in or sign-out. For signed-in staff it also carries the staff tabs (Board, Printers,
Analytics, History, Poster), a round tab row from sm and a five-column icon-over-label grid on
phones; the active tab takes the near-black select fill. Search is not in the bar; it lives in
the Printers panel header.

CARD ANATOMY: Every printer card has the same four rows in every state, so mixed rows stay level:
(1) name, with the filament colour dot and type on the right; (2) the one big thing, time left
with its percentage, or the state word in its ink; (3) a bar, orange progress while working or a
full bar in the state colour; (4) one short detail line. A faint state wash from the top-right
corner; none when unavailable. Staff add a fifth hair-ruled line (file name or connection
problem); the Photos switch adds a photo under the name.

STORY: A student opens the board, reads the summary cards (open now, printing, within the hour,
unavailable), filters by state or colour or searches in the Printers panel, scans the schedule
for what frees up next, and taps a printer for its live photo. Staff see the same board with the
staff tabs in the top bar and their extras on each card.

FIRST VIEWPORT: Phone: the top bar (live status, theme, Staff), the summary cards two by two,
then "Next to finish" (three rows), then the Printers panel with its search, the status
segmented control and a row of colour chips (swatch plus count). Desktop: the full-width top bar,
four summary cards in a row, then the Printers panel (search in its header) beside the "Next to
finish" schedule and "Filament loaded" panels in a 21rem column.

FORM: Seed 8091a1b9 was rolled, then replaced by the user-pinned reference image, then re-skinned
to neutral modern glass. Signature move: the "Next to finish" schedule set like a calendar day
(clock time, a bar in the loaded filament's colour, printer over its type and % done, time left).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
