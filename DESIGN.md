---
name: Polar Plate
description: A modern glass dashboard for the ONU Makerspace printers, read at a glance from a phone at the lab door.
colors:
  busy: "#f37021"
  busy-ink: "#a8470c"
  focus: "#f37021"
  open: "#1f9d55"
  open-ink: "#137040"
  alert: "#dc3a42"
  alert-ink: "#b0222c"
  idle: "#a3a9b4"
  idle-ink: "#5b6372"
  ground: "#eef0f3"
  bg-top: "#f5f6f8"
  bg-bottom: "#e6e9ee"
  glow-1: "rgb(120 200 235 / 0.3)"
  glow-2: "rgb(130 150 255 / 0.24)"
  glow-3: "rgb(150 225 200 / 0.22)"
  panel: "rgb(255 255 255 / 0.62)"
  panel-strong: "rgb(255 255 255 / 0.84)"
  panel-solid: "#ffffff"
  panel-2: "rgb(15 23 42 / 0.04)"
  glass-edge: "rgb(255 255 255 / 0.9)"
  raise: "#ffffff"
  tint-1: "rgb(15 23 42 / 0.045)"
  tint-2: "rgb(15 23 42 / 0.085)"
  hair: "rgb(15 23 42 / 0.08)"
  line: "rgb(15 23 42 / 0.09)"
  line-strong: "rgb(15 23 42 / 0.18)"
  ink: "#0f1218"
  ink-2: "#485060"
  ink-3: "#636b7a"
  select: "#0f1218"
  select-ink: "#ffffff"
  series-1: "#2a78d6"
  series-amber: "#e2700f"
  series-fail: "#d03b3b"
  series-cancel: "#9a6bd0"
typography:
  stat-figure:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "3.25rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.045em"
    fontFeature: "tnum"
  time-left:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.035em"
    fontFeature: "tnum"
  time-unit:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "max(0.46em, 0.75rem)"
    fontWeight: 500
    letterSpacing: "normal"
  headline:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  state-word:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  body-small:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.333
  label:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  mono:
    fontFamily: "'Geist Mono Variable', ui-monospace, 'SFMono-Regular', Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
rounded:
  input: "10px"
  inset: "12px"
  callout: "16px"
  tile: "20px"
  stat: "22px"
  panel: "24px"
  sheet: "28px"
  full: "9999px"
spacing:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "20px"
  xl: "24px"
components:
  top-bar:
    backgroundColor: "{colors.panel-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "6px"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "20px"
  stat-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.stat}"
    padding: "16px"
  printer-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "16px"
  nav-tab:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 16px"
  nav-tab-active:
    backgroundColor: "{colors.select}"
    textColor: "{colors.select-ink}"
  status-pill-open:
    textColor: "{colors.open-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: "24px"
    padding: "0 8px"
  status-pill-busy:
    textColor: "{colors.busy-ink}"
    rounded: "{rounded.full}"
    height: "24px"
    padding: "0 8px"
  status-pill-alert:
    textColor: "{colors.alert-ink}"
    rounded: "{rounded.full}"
    height: "24px"
    padding: "0 8px"
  status-pill-idle:
    textColor: "{colors.idle-ink}"
    rounded: "{rounded.full}"
    height: "24px"
    padding: "0 8px"
  button-primary:
    backgroundColor: "{colors.select}"
    textColor: "{colors.select-ink}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 16px"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 16px"
  button-secondary-hover:
    backgroundColor: "{colors.raise}"
  button-quiet:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 16px"
  button-quiet-hover:
    backgroundColor: "{colors.tint-1}"
    textColor: "{colors.ink}"
  button-danger:
    textColor: "{colors.alert-ink}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 16px"
  search-field:
    backgroundColor: "{colors.tint-1}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 14px"
  text-input:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    height: "44px"
    padding: "0 12px"
  segmented-control:
    backgroundColor: "{colors.tint-1}"
    rounded: "{rounded.full}"
    padding: "4px"
  segment-selected:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: "40px"
  color-chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink-3}"
    rounded: "{rounded.full}"
    height: "36px"
  color-chip-selected:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink-2}"
  schedule-row:
    textColor: "{colors.ink}"
    rounded: "{rounded.callout}"
    padding: "8px"
  schedule-row-hover:
    backgroundColor: "{colors.tint-1}"
  dialog:
    backgroundColor: "{colors.panel-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "24px"
  sheet:
    backgroundColor: "{colors.panel-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    width: "440px"
---

# Design System: Polar Plate

## Overview

**Creative North Star: "Clear Glass on Cool Air"**

The makerspace's printers as a calm, modern dashboard: frosted white panels floating directly on a cool neutral field. The backdrop is drawn in CSS (a pale gray gradient with three faint cool glows, cyan from the top-left, periwinkle from the right and mint from the bottom-left, under a fine grain at 5%), never an image, and it exists only so the glass has something to frost. There is no outer window and no decorative motif; the panels themselves are the composition. Dark mode is the same room with the lights down: a true neutral near-black with the glows nearly gone, not a tinted charcoal.

The density is a dashboard's, not a document's: four summary cards (the public board's theme and staff sign-in tucked into the top-right one; staff get a glass bar with the tabs above), then a card grid of printers beside a schedule and a filament list. Every printer card has the same four rows in every state, so twenty compare at a glance and a row of mixed states stays level. Numbers carry the page: big tabular Geist figures with small units ("34 min", "1 h 06 min"). The neutral grays do all the structural work; hue appears only when it names a printer state, and ONU orange is the color of "printing" and nothing else on the board.

The world refuses the instrument costume (no LED digits, no console bands) and the gray admin grid. The staff area is the same frame: the same top bar, now carrying the staff tabs, over the same panels. Signed-in staff see those tabs on the board too, so moving between board and staff never changes the frame.

**Key Characteristics:**
- Frosted white panels floating directly on a cool neutral backdrop; no outer window.
- The glass top bar exists only for staff, to carry the tabs. Students get only two icon buttons (theme, and a user-circle for staff sign in) inside the top-right summary card, so the board spends no height on chrome.
- Color means state only: green open, ONU orange printing, red needs attention, cool gray unavailable.
- A uniform four-row printer card in every state.
- Geist throughout, tabular figures, big figures with small units.
- Soft rounding; bars, buttons, pills, chips and tabs are fully round.

## Colors

Cool neutral glass and slate inks on a pale gray field, with four state colors that each carry a darker ink for text.

### Primary
- **ONU Orange** (busy): the "printing" state only: lamp dots, progress fills, the summary bar's printing segment, the just-changed card flash.
- **Burnt Orange Ink** (busy-ink): orange as text, for any printing-state word that must pass AA.
- **Focus** (focus): keyboard focus rings and the text caret share the orange value. This is the one sanctioned non-state use, because a focus ring must stand out against neutral glass.

### Secondary
- **Open Green** (open) / **Deep Open Green** (open-ink): a free printer. The open check and the lamp use open; the open count and "1 open" counts use open-ink.
- **Signal Red** (alert) / **Deep Signal Red** (alert-ink): needs attention. The card gains a 2px inset red outline at 70%; text uses alert-ink.
- **Cool Ash** (idle) / **Slate Ink** (idle-ink): offline or out of service. The bar is idle at 60%.

### Neutral
- **Cool Ground** (ground, bg-top, bg-bottom) with **Cool Glows** (glow-1, glow-2, glow-3) and grain: the page and its backdrop only.
- **Frosted White** (panel, glass-edge): every panel and card. **Strong Frost** (panel-strong) for surfaces with content moving behind them: the top bar, the sticky filter bar, sheets and dialogs. **Solid White** (panel-solid) replaces all glass when transparency is reduced.
- **Raised White** (raise): selected segment, selected color chip, selected filament row, secondary-button hover.
- **Recesses and washes** (panel-2, tint-1, tint-2): the search well, inputs, segmented tracks, progress tracks, row hovers.
- **Hairlines** (hair, line, line-strong): rings on wells and selected rows, list rules, input rings.
- **Ink** (ink), **Slate** (ink-2), **Muted Slate** (ink-3): primary text, secondary text, labels, units and detail lines.
- **Select** (select / select-ink): the primary button and the active nav tab, near-black on white in light mode and inverted in dark.
- **Chart series** (series-1, series-amber, series-fail, series-cancel) and a heat ramp (in the sidecar) for staff analytics only.

### Named Rules
**The State-Only Color Rule.** Hue on a surface names a printer state. Green, orange, red and gray are never decoration, branding or emphasis; the neutral slates do that work.

**The Two-Inks Rule.** Every state color has an ink twin. The bright value fills dots, bars and washes; text always uses the -ink value.

**The Orange Means Printing Rule.** ONU orange is the printing state. Apart from the focus ring and caret, nothing else on the board is orange.

## Typography

**Display Font:** Geist Variable (with ui-sans-serif, system-ui)
**Body Font:** Geist Variable
**Label/Mono Font:** Geist Mono Variable, for staff-only codes (serials, access codes, file names)

**Character:** One family doing everything, sharpened by tight negative tracking on the big numbers and relaxed by small, plain units beside them.

### Hierarchy
- **Stat figure** (600, 2.75rem phones to 3.25rem from sm, line-height 1, -0.045em, tabular): the four summary counts.
- **Time left** (600, 1.75rem to 2rem on cards, 3rem in the printer sheet, 1.125rem in the schedule; -0.035em, tabular), with **time units** (500, max(0.46em, 0.75rem), ink-3) for "h" and "min".
- **Headline** (600, 1.25rem, -0.02em): dialog titles, empty and error states.
- **State word** (600, 1.0625rem to 1.1875rem, -0.015em): the card's second row when there is no time to show ("Open", "Offline", "Out of service"), in the state's ink.
- **Title** (600, 0.9375rem, -0.01em): printer names on cards.
- **Body** (400, 0.875rem): footers, descriptions, schedule printer names. Long copy caps at 60ch.
- **Body small** (400, 0.75rem): the card's detail line, the schedule subline (type and % done), filament type beside the card's color dot, percentages.
- **Label** (600, 0.75rem, 0.08em, uppercase, ink-3): panel titles and staff page titles; 0.6875rem on summary cards and schedule groups.

### Named Rules
**The Tabular Rule.** Every number that updates (counts, minutes, percentages, clock times) is set with tabular figures so live changes never jitter.

**The Big Number, Small Unit Rule.** A time is a large figure followed by a unit at under half its size in ink-3. Never set "min" at the figure's size.

## Layout

The page is a centered column, max 1440px, inset 12px on phones, 24px from sm, 40px from lg, with 16px (20px from sm) gaps between bands. Panels sit on the backdrop directly.

- **Top bar:** staff only. Tabs lead the bar from lg (on phones they drop to their own row); the theme button and sign-out sit on the right on every page (no email: the board has none, so nothing shifts). The public board has no bar: the theme button and an icon-only staff sign-in (UserCircle, labelled "Staff sign in") sit in the top-right corner of the top-right summary card (Unavailable on desktop, Printing on phones). While the summary cards aren't shown (loading, error, no printers) they get a plain right-aligned row. There is no live badge; the stale-data warning under the summary cards covers a stalled feed, and the footer's Live/Demo switch names the data source.
- **Summary:** four stat cards, 2 by 2 on phones, 4 across from lg (10px gaps on phones, 16px from sm).
- **Body:** from lg a two-column grid, the Printers panel (fluid) beside a 21rem sticky column holding "Next to finish" and "Filament loaded". Below lg the schedule (three rows) moves above the Printers panel and the filament list becomes the color-chip row inside the filters.
- **Printers panel:** no title row. The filter bar has no surface of its own at rest (the controls sit straight on the panel) and turns into strong frosted glass only while it is stuck to the top of the screen, so it stays readable over cards scrolling under it. It holds the status switch, the search field (filling the space between, from sm) and Photos. On phones search sits behind a button and opens as its own row in the bar.
- **Printer grid:** 2 columns on phones, 3 from sm, 4 from xl; 10px to 14px gaps.
- **Filters** stick to the top of the viewport while the board scrolls.
- **Rhythm:** 6, 10, 16, 20, 24px steps. Cards pad 14px on phones and 16px from sm; panels 16px then 20px (the Printers panel tightens to 10px on phones so cards keep their width).
- **Sheets:** a bottom sheet (max 88dvh) on phones, a 440px right-hand drawer from md.

## Elevation & Depth

Depth is frosted glass over a quiet field. Static panels and cards are translucent white with a 1px inset white edge and a soft, cool, two-layer slate shadow; they do not blur. A real backdrop blur (22px, saturate 1.7) is added only where content moves behind a surface: the top bar, the sticky filters, sheets and dialogs. Dark mode swaps the slate shadows for deep black ones and the white edges for faint 8% white ones.

### Shadow Vocabulary
- **Glass rest** (`inset 0 0 0 1px var(--glass-edge), var(--shadow)`): every panel, card and the top bar.
- **Glass lift** (`inset 0 0 0 1px var(--glass-edge), var(--shadow-hover)`): printer cards on hover, with a 2px rise.
- **Selected control** (`0 1px 3px rgb(15 23 42 / 0.12)`, 0.14 on filament rows): selected segment and selected filament row.
- **Just changed** (`0 0 0 2px var(--busy)`, fading over 2.8s): a card whose state changed.

### Named Rules
**The Float On Air Rule.** Panels float directly on the backdrop. There is no outer window or frame, so glass never sits on glass; only bars, sheets and dialogs layer over other glass.

**The Blur Where It Moves Rule.** Backdrop blur is for surfaces with content moving behind them. Static panels rely on translucency and the edge, not blur.

**The Reduced Transparency Rule.** Under prefers-reduced-transparency every glass surface becomes panel-solid, blur is removed, and the backdrop disappears.

## Shapes

Soft rounding that tightens as surfaces nest: panels and dialogs 24px, summary cards 20px to 22px, printer cards 20px (the tile radius), sheets 28px on their open edge, callouts and schedule rows 16px, photos and insets 12px, form inputs 10px. The top bar is fully round from lg and 24px when it stacks on phones. Buttons, tabs, status pills, segmented controls, chips, the search field, bars and swatches are fully round. Edges are inset hairlines rather than borders.

## Components

### Top bar and navigation
- **Bar:** strong frosted glass with blur, 6px padding, fully round from lg. Carries the staff tabs, the theme button and sign-out.
- **Staff tabs:** five icon-and-label tabs (Board, Printers, Analytics, History, Poster) shown to signed-in staff on every page, the board included. From sm a row of 40px round tabs; on phones a five-column grid of 48px stacked icon-over-label tabs with 18px corners.
- **States:** rest ink-2; hover tint-1 wash and ink; active is the select fill (near-black with white text, inverted in dark) with the Phosphor icon in its fill weight.

### Printer card (signature)
Frosted card, 20px corners, 14px to 16px padding, 10px between rows, with no color wash: state color lives only in the word and the bar. Four fixed rows in every state:
1. **Name and filament:** printer name (title, truncates) on the left; a 12px color dot and the filament type (body small, ink-2) on the right.
2. **The one big thing:** a 32px-high row holding the time left with its percentage right-aligned, or the state word at 1.1875rem ("Open", "Offline", "Out of service"). This full card is for printing printers only. Every other state gets a short card: the same name-and-filament row, then a filled state icon and the state word (green check + "Open" in ink; red warning + "Needs attention" in alert-ink; gray wifi-slash "Offline" or wrench "Out of service" in ink-2), and a detail line only when there is one. No bar, no tint. The word is ink like the time (ink-3 when unavailable, alert-ink for "Needs attention") and the bar under it carries the color. The percentage is 1rem. A paused time fades to 55%.
3. **A bar:** 6px, fully round. Working: orange progress on a tint-2 track. Otherwise a full bar in the state color (open green, alert red, idle at 60%).
4. **One detail line:** body small, ink-3, a fixed 16px line ("Done 9:00 PM", "Heating up · Done 10:00 PM", "Paused at 66%", "Last seen 8:01 PM"), empty but reserved for open printers.

Staff add a hair-ruled fifth line (file name, or a connection problem in alert-ink). With the Photos switch on, a 16:9 photo slots in under the name row. Hover lifts 2px with the deeper shadow; press scales to 0.985. Errors add the 2px inset red outline.

### Stat card
Frosted, 20px to 22px corners: a small uppercase label, the stat figure (with "of 20 printers" or "free up" in ink-2), and a one-line foot. "Open now" carries a segmented availability bar (green, orange, idle at 60%).

### Next to finish
A panel set like a calendar day. Rows grouped under "Within the hour", "Later today", "Tomorrow". Each row is a four-column grid: clock time (4.5rem column, tabular, never wraps, ink-2), a 5px by 36px bar in the loaded filament's own color with an inset ring, the printer name over a subline of filament type and "% done" (body small, ink-3), and the time left at 1.125rem. Rows are 16px-rounded buttons that wash with tint-1 on hover. A "See all N" link with an arrow sits in the panel header.

### Filament loaded
A list of 22px swatches with the color name, the printer count, and the open count in open-ink. Rows toggle the color filter: selected rows rise to raise with a hairline ring, a small shadow and a check.

### Filters, segmented controls and color chips
- **Filter bar:** strong frosted glass with blur, 20px corners, sticky.
- **Segmented control:** a tint-1 track with a hairline ring; the selected segment rises to raise with a hairline ring and a small shadow. The status filter's options wear a lamp and a count. The same pattern serves the Live/Demo data toggle and the analytics range.
- **Color chips (below lg):** a sideways-scrolling row fading at its right edge. Each chip is a round glass pill holding only a 22px swatch and a tabular count (the color name is for screen readers and the tooltip). Selected chips rise to raise with a 2px ink ring at 60% and a small clear button.

### Status pill
Used in the printer sheet and the staff Printers page, not on board cards. An outlined pill: a 1px inset ring of the state color at 55% (40% when paused, line-strong when unavailable), the -ink color for the word, and a lamp. The lamp carries state by form as well as color: solid for open, printing and error; a hollow ring for paused; a struck-through ring for unavailable. 24px high, 28px in the sheet.

### Swatch
A round filament chip with an inner bottom shade and a 1px inset ring (black at 15%, white at 20% in dark), so white filament still reads. Unknown color shows a fine diagonal hatch.

### Buttons
- **Shape:** fully round, 40px high (44px for primary actions on forms), 16px horizontal padding, 0.875rem medium.
- **Primary:** select on select-ink; hover drops to 90% opacity.
- **Secondary:** frosted glass, hover to raise.
- **Quiet:** ink-2 text; tint wash and ink on hover.
- **Danger:** alert-ink text with a 1px alert ring at 60%, filling red only on hover or focus.
- **Press:** scale to 0.98; disabled at 50%.
- **Icon buttons:** 24px to 36px circles on a tint-1, tint-2 or panel-2 well.

### Inputs / Fields
- **Search:** a 40px round recessed well (tint-1, hairline ring) in the Printers panel header, magnifier icon, a small round clear button; a 2px focus ring on focus-within.
- **Text input / select:** 44px, 10px corners, panel-2 recess with a 1px line-strong ring; focus swaps to a 2px focus ring; invalid shows a 2px alert ring and an error line with a filled warning icon in alert-ink.

### Sheets and dialogs
Native dialog elements over a cool 32% scrim with a 6px blur. Printer details open as a strong-glass sheet (bottom sheet with a grab handle on phones, right drawer from md) sliding in over 280ms on the expo-out curve, leading with the time left at 3rem beside the clock finish time, then a hair-ruled definition list and the live photo. Staff forms open as a centered 24px dialog, max 520px.

## Do's and Don'ts

### Do:
- **Do** float panels directly on the backdrop as frosted white glass with the inset edge and soft slate shadow.
- **Do** put the shared glass top bar on every page, with the staff tabs inside it for signed-in staff.
- **Do** show printers in three sections, always in this order: Open, Printing, Unavailable (each headed with an uppercase label and count; the heading is hidden when only one section shows). There is no sort control: open printers go by name, printing ones by soonest finish, unavailable ones faults first. Cards within a section always share one anatomy, so rows stay level.
- **Do** use a state color only to mean that state, with its -ink twin for any text.
- **Do** pair every state color with a word, so state never depends on color alone.
- **Do** set every changing number in tabular Geist, big figure and small ink-3 unit.
- **Do** add backdrop blur only to surfaces with content moving behind them, and honor reduced transparency and reduced motion.
- **Do** design dark mode as true neutral near-black, never tinted.

### Don't:
- **Don't** wrap the page in an outer window or frame, or nest glass panels inside a glass pane.
- **Don't** use ONU orange for anything but printing (focus ring and caret excepted).
- **Don't** add decorative backdrop motifs (ribbons, imagery); the backdrop is a gradient, three faint cool glows and a fine grain.
- **Don't** use LED or segment digits, console bands, or other instrument costume.
- **Don't** fall back to a gray admin grid or a sidebar; the staff area uses the same top bar and panels.
- **Don't** use warm brown shadows or scrims; shadows in this world are cool slate.
- **Don't** give an unavailable printer a colored wash.

## Phones and tablets (below lg)

- **Summary:** one compact card replaces the four summary cards: the open count (2.25rem, open-ink) "open of 20", the fleet bar, a line of "● 11 printing  ● 2 unavailable", and a tappable "Next free: <printer>" row with its time left. The theme and sign-in (sign-out for staff) sit in its top-right corner.
- **No "Next to finish" panel:** the Printing section is already ordered by soonest finish, so the schedule would repeat it. The panel, and the filament list, are lg and up only.
- **Staff bar:** on phones it holds only the tabs. The theme and sign-out sit just below it on the right on every page: in the summary card's corner on the board, at the end of the page-title row on staff pages (passed through the `PageControls` context).

## Printer status for staff (from the technician's questionnaire)

- **Reserved** is a fourth staff-set status next to In service, Out of service and Retired. On the board it sits in the Unavailable section with a calendar-check icon, the gray state word and the staff note as its detail line ("ENGR 1050, Tue/Thu"). Out of service shows its note the same way.
- **Quick status switch:** a three-option segmented control (In service, Reserved, Out of service) under each printer's status on the staff Printers page and in the printer details for staff. In service applies at once; the other two open a small dialog for an optional note.
- **File names are public:** every printing card ends with a file line (file icon and name) under a hairline, kept even when empty so the cards stay level. A staff connection problem replaces it for signed-in staff.
- The door-poster page is gone (QR codes weren't wanted).
- **Request to reserve:** students (not staff) see a "Need this printer?" section at the bottom of the printer details with one full-width glass button. It opens a dialog in the Add printer style: Your name, then Date (native date picker) and Time (optional) side by side (stacked on phones), Class or project (optional), Message (optional), and a divided footer with Cancel / Open email. Name and date are required. Open email opens the student's email app with the request written out ("3D Printer Reservation Request: <printer>"); the footer then swaps to a one-line note ("Email app didn't open? Copy the message and send it to <address>.") and Copy address / Copy message chips, for computers with no email app, and Done. The address comes from VITE_RESERVATION_EMAIL; without it the section is hidden.

## Staff Printers table and icons

- **Table:** five columns: Printer (name only; IP, serial, model and firmware are in the Edit dialog), Status (one line: state pill, time left and its detail such as "Done 10:53 PM"; a connection problem replaces the detail in alert-ink, followed by the printer's IP), Current job, Filament, and a fixed-width actions column. The Edit dialog is compact: a strip of four small labeled cells (Model, Serial, IP address, Firmware; 2×2 on phones) under the title, then Name and Access code side by side (stacked on phones), and a footer with quiet Retire (or Return to service) and Delete on the left and Cancel/Save on the right. Retire and Delete each swap the footer for a short confirmation (Delete asks for the printer's name). No Status field: the status menu owns that. The Add printer dialog matches: the same details strip (Model, Network name, IP address, Firmware) when the printer was found on the network, the serial field, Name and Access code side by side, and the same divided footer (Cancel / Add printer on the right). Cells are vertically centered. Rows tint on hover; retired rows fade to 60%.
- **Status menu:** in the table and phone cards the quick status switch is a single outlined button showing the current status (icon, label, caret) that opens a small glass menu of In service, Reserved and Out of service. The printer details keep the full three-option switch, spanning the sheet's width in three equal segments.
- **Icons:** Phosphor throughout.
- **App icon and share image:** the ONU athletics logo (the polar bear over "ONU"), centered on a square; on a white square for iOS and Android's maskable icon.

## Account menu

Signed-in staff see a user-circle button where Sign out used to be (staff bar, board corner, phone title rows). It opens a small solid menu: "Signed in as" with the email, Change password (opens /staff/reset-password, which works for anyone signed in, not only from a reset email) and Sign out. The menu is solid rather than frosted, because a blur nested inside the frosted top bar can't see past it.

