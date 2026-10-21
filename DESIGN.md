---
name: Polar Plate
description: A calm glass board that answers "is one free, and if not, when?" in one glance.
colors:
  ground: "#eef1f4"
  panel: "rgb(255 255 255 / 0.62)"
  panel-strong: "rgb(255 255 255 / 0.8)"
  panel-solid: "#fbfcfd"
  panel-2: "rgb(17 22 30 / 0.04)"
  glass-edge: "rgb(255 255 255 / 0.9)"
  tint-1: "rgb(17 22 30 / 0.045)"
  tint-2: "rgb(17 22 30 / 0.085)"
  raise: "#ffffff"
  hair: "rgb(17 22 30 / 0.08)"
  line: "rgb(17 22 30 / 0.09)"
  line-strong: "rgb(17 22 30 / 0.18)"
  ink: "#12161c"
  ink-2: "#454c56"
  ink-3: "#5b626c"
  select: "#12161c"
  select-ink: "#fbfcfd"
  open: "#12a05b"
  open-ink: "#0f7a45"
  busy: "#ef7d1a"
  busy-ink: "#a8530b"
  alert: "#dc3a3a"
  alert-ink: "#b42727"
  idle: "#9097a1"
  idle-ink: "#5b626c"
  focus: "#ef7d1a"
  aurora-green: "rgb(62 210 130 / 0.34)"
  aurora-amber: "rgb(255 150 50 / 0.26)"
  aurora-blue: "rgb(90 160 255 / 0.32)"
  series-amber: "#e2700f"
  series-finished: "#2a78d6"
  series-fail: "#d03b3b"
  series-cancel: "#9a6bd0"
typography:
  display:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
    fontSize: "4.5rem"
    fontWeight: 600
    lineHeight: 0.9
    letterSpacing: "-0.05em"
    fontFeature: "tnum"
  time-left:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.25rem"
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
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  card-state:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  card-name:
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
  label:
    fontFamily: "'Geist Variable', ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
  code:
    fontFamily: "'Geist Mono Variable', ui-monospace, 'SFMono-Regular', Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
rounded:
  field: "10px"
  inset: "12px"
  row: "14px"
  tile: "20px"
  dialog: "24px"
  bar: "26px"
  pane: "28px"
  full: "9999px"
spacing:
  gutter-sm: "12px"
  gutter: "24px"
  card-sm: "14px"
  card: "16px"
  pane-sm: "16px"
  pane: "28px"
  grid-gap-sm: "12px"
  grid-gap: "16px"
  page-max: "1400px"
components:
  button-primary:
    backgroundColor: "{colors.select}"
    textColor: "{colors.select-ink}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "40px"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.raise}"
  segmented-switch:
    backgroundColor: "{colors.tint-1}"
    rounded: "{rounded.full}"
    padding: "4px"
  segment:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 20px"
  segment-active:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  filter-chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    height: "40px"
  filter-chip-selected:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
  printer-card:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    padding: "16px"
  overview-pane:
    backgroundColor: "{colors.panel-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pane}"
    padding: "28px"
  filter-bar:
    backgroundColor: "{colors.panel-strong}"
    rounded: "{rounded.bar}"
    padding: "8px"
  sheet:
    backgroundColor: "{colors.panel-strong}"
    rounded: "{rounded.pane}"
    width: "440px"
  input:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    height: "44px"
    padding: "0 12px"
  progress:
    backgroundColor: "{colors.tint-2}"
    rounded: "{rounded.full}"
    height: "6px"
---

# Design System: Polar Plate

## Overview

**Creative North Star: "The Glass Board"**

A calm board of frosted panes floating over a faint, fixed aurora of the board's own green and amber plus a daylight blue. Each pane answers one question with one big number, set large in the UI face itself. There is no costume: no LED digits, no dials, no instrument faces, no status pills. The seven-segment laundry-room language is retired and must not come back.

Density is moderate and even. Twenty printers sit in a regular grid of identical cards so they compare at a glance; the overview pane above them gives the fleet in one sentence ("7 of 20 printers open"), one segmented bar, and the signature "freeing up" timeline. Colour is reserved for state, so a screen of mostly grey ink with a few green and amber marks reads correctly before a word is read.

Light and dark are true opposites, not a dimmed copy: pale cool ground and white glass by day, near-black ground and smoked glass by night, each with its own state shades tuned for contrast.

**Key Characteristics:**
- Frosted glass panes (translucent fill, lit inner edge, soft shadow) over a fixed aurora.
- Geist throughout, tabular figures for every number.
- One big number per printing card, with small units ("34 min", "1 h 06 min").
- Colour only for state: open, busy, alert, idle, each with an AA ink for text.
- State as a dot plus a word, identical on the board and in the staff area.
- Signature: the "freeing up" timeline in the overview.

## Colors

A near-neutral glass palette with four state colours and nothing decorative.

### Primary (state)
- **Open Green** (open, text in open-ink): free printers. Dots, fleet-bar segment, the timeline's "now" dot, the card's corner wash; open-ink sets the overview count and "Ready to print".
- **Busy Amber** (busy, text in busy-ink): printing, starting and paused. Progress fills, timeline markers, the first-hour shading, the just-changed ring, the caret and the focus ring.
- **Alert Red** (alert, text in alert-ink): needs attention. The card's inner outline, error washes, staff connection problems.
- **Idle Grey** (idle, text in idle-ink): offline and out of service. The struck dot and the muted fleet segment; idle cards get no wash.

### Neutral
- **Cool Ground** (ground): the page behind the aurora.
- **Frosted Glass** (panel / panel-strong / panel-solid): resting panes; panes over moving content (filter bar, sheets, dialogs, overview); the opaque fallback when transparency is reduced.
- **Lit Edge** (glass-edge): the 1px inner highlight that makes a pane read as glass.
- **Tints** (tint-1, tint-2, panel-2): recessed tracks, hover fills, switch wells, inputs.
- **Raise** (raise): the selected segment, chip or tab lifted out of its well.
- **Hairlines** (hair, line, line-strong): card footers, sheet dividers, underlines, drag handle.
- **Ink ramp** (ink, ink-2, ink-3): names and numbers; secondary text and labels; units, ticks, captions.
- **Selection Ink** (select / select-ink): primary buttons. The neutral ink, never a state colour, marks what is chosen.

### Charts (the validated exception)
- **Series Amber** for every single-series chart, with an eight-step amber heat ramp for heatmaps.
- **Finished Blue / Fail Red / Cancel Violet** (series-finished, series-fail, series-cancel) for outcome charts only. This set was checked with the dataviz palette checker against the panel colour; keep it together.

### Named Rules
**The State-Only Rule.** Hue means state. If a colour on the board doesn't mean open, busy, alert or idle, it is filament (a swatch) or a chart. Nothing else is coloured.

**The Ink Rule.** State text always uses the "-ink" shade (open-ink, busy-ink, alert-ink, idle-ink); the bright shade is for dots, bars and washes only.

**The Neutral Selection Rule.** Selection and the active tab are neutral: raise fill, hairline ring, ink text, or a solid ink button. State colours never mean "selected".

## Typography

**Display Font:** Geist Variable (with ui-sans-serif, system-ui)
**Body Font:** Geist Variable
**Label/Mono Font:** Geist Mono Variable, only for serials, IP addresses, URLs and error codes in the staff area

**Character:** One quiet grotesk carries everything; scale and weight do the work an instrument face used to. Big numbers are tightly tracked, units stay small and grey.

### Hierarchy
- **Display**: the overview's open count (3.5rem on phones, 4.5rem from sm up), set in open-ink when any printer is free, beside "of N printers open" at 1.125–1.25rem medium ink-2.
- **Time Left**: the card's one number (2rem phones, 2.25rem up; 3rem in the printer sheet; 1.375rem in timeline rows). Units "h" and "min" at the time-unit size in ink-3. Minutes are zero-padded after an hour ("1 h 06 min").
- **Headline**: page titles in the staff area (1.5rem phones, 1.75rem up).
- **Title**: sheet and dialog titles.
- **Card State**: the card headline when there is no time ("Ready to print", "No signal"), coloured by the Ink Rule.
- **Card Name**: printer names, clamped to two lines with the space reserved.
- **Body**: lists, counts, details; 0.8125rem for card details such as "Done 9:21 PM".
- **Label**: the StatusLine word and the percentage beside progress.

### Named Rules
**The One Number Rule.** A printing card has exactly one big number: time left. Percent, finish clock and filament stay small.

**The Tabular Rule.** Every number that can change (counts, times, percents, ticks) is set with tabular figures.

**The Plain Face Rule.** No LED, seven-segment, dial or monospace display faces for status. Big numbers are Geist.

## Layout

A centred column up to 1400px with 12px gutters on phones and 24px from sm up. The order never changes: overview pane, then the sticky filter bar, then the card grid, then a plain footer.

- **Overview pane:** stacked on phones; from lg, two columns (availability left, freeing-up right, ratio 1 : 1.15) split by a hairline with 40px between. Phones show two timeline rows, sm and up show three. "Open now" (plain underlined name links separated by middots, up to 12, then "and N more") appears only from lg.
- **Card grid:** 2 columns on phones, 3 from sm, 4 from lg, 5 from xl; 12px gaps, 16px from sm. Cards stretch to equal height, the filament footer pinned to the bottom.
- **Filter bar:** sticks to the top (respecting the safe area). The status switch fills the row on phones; the colour chips scroll sideways in one row and fade out at the right edge. Sort only appears from md.
- **Printer details:** a bottom sheet up to 88% of the viewport on phones, a 440px right drawer from md.
- **Staff area:** the same 1400px column under a glass top bar; on phones the tabs become a five-column grid of stacked icon-over-label cells.

## Elevation & Depth

Depth is glass: every surface is a translucent pane with a 1px lit inner edge and a soft, long, low-opacity shadow. Because the aurora is fixed and very soft, resting panes don't need a live blur to look frosted; a real backdrop blur (22px, saturate 1.7) is used only where content moves behind the pane: the sticky filter bar, sheets, dialogs. With reduced transparency, panes go solid and the aurora is removed.

### Shadow Vocabulary
- **Pane** (inset 1px glass-edge plus the soft shadow): every resting pane and card.
- **Pane hover** (a deeper version of the soft shadow): cards on hover, together with a 2px lift.
- **Raised segment** (a tight 1px–3px shadow plus a hairline ring): the selected segment, Photos switch and active tab.
- **Marker cut-out** (a 2px ring in panel-solid): timeline markers, so they sit cleanly on the track.

### Named Rules
**The Blur-Only-Where-It-Moves Rule.** Backdrop blur is for panes with content scrolling or sliding behind them. Resting cards use fill, edge and shadow only.

## Shapes

Soft and continuous. Panes are generously rounded and grow rounder with size: cards at the tile radius (20px), the filter bar (26px), the overview, sheets and staff top bar at the pane radius (28px), dialogs (24px). Inside a pane, photos and callouts use the inset radius (12px); tappable rows and inline notices use 14px; text fields use 10px. Every control (buttons, segments, chips, switches, progress lines, the fleet bar, dots) is fully round. Dividers are hairlines, never heavy rules.

## Components

### Status (Lamp and StatusLine)
Character: state you can read in greyscale.
- **Lamp:** a solid dot for steady states (open, printing, starting, error); a hollow amber ring when paused; a hollow grey ring struck through at 45 degrees when offline or out of service. 8px on cards and in the switch, 9–10px elsewhere.
- **StatusLine:** the lamp plus a semibold ink-2 word ("Open", "Printing", "Paused", "Needs attention", "Offline", "Out of service"). The same pair appears on board cards, in the printer sheet, and in the staff Printers table.

### Printer Card
Character: twenty identical faces, compared at a glance.
- **Anatomy, top to bottom:** status line (with a camera glyph at the right when a fresh photo exists and Photos is off); the name, two lines reserved; the big time with a slim progress line, its percent, and "Done <time>" below, or a Card State headline with one detail line; optional camera photo (inset radius); the filament footer above a hairline (swatch plus "Sky Blue PLA").
- **Spill:** the state colour washes in at about 11% from the top-right corner. Idle cards have none.
- **States:** hover lifts 2px with the deeper shadow; press settles and scales to 0.985; an error card adds a 2px alert outline inside its edge; a card whose state just changed holds a busy-amber ring that fades over 2.8s. Paused times dim to 60%.
- **Staff extras:** signed-in staff also see the print's file name (file glyph, ink-3) and any connection problem (warning glyph, alert-ink) in the footer and in the printer sheet. Demo mode hides both so the demo shows exactly what students see.

### Overview Pane
- The display count, the segmented fleet bar (10px tall, one rounded segment per state in board order, sized by count, 4px gaps) with a dot, a count and a word for each state below, and, from lg, "Open now".
- A busy-tinted notice appears when the printers stop reporting.

### Freeing-Up Timeline (signature)
- **The line:** the next one to six hours as a thin rounded track. The first hour is shaded with a faint amber band; "Now" is an open-green dot with a soft halo at the left edge.
- **Markers:** each printing printer is a small amber dot at its finish time. Markers that would touch merge into one larger dot showing the count in white. Finishes beyond the horizon are summarised as "+N later".
- **Ticks:** clock labels every 30 minutes up to two hours, otherwise hourly, in ink-3.
- **Header:** "Next to finish" (or "Next to free up" when none are open) with "N free up by <time>" on the right, or "first at <time>".
- **Rows:** below the line, the soonest finishes as tappable rows: name, progress line, time left and finish clock. The line itself is a picture; the rows are the tap path and say the same thing in words.

### Filter Bar
- **Style:** a sticky strong-glass pane with blur.
- **Segmented switch:** Open, Printing, All, each with its lamp and a tabular count, in a tinted well; the selected segment is raised.
- **Colour chips:** round glass chips with a 22px filament swatch, name and count; selected chips go raise with an ink ring and a small clear button.
- **Photos switch:** a round glass toggle; on, it is raised with an amber inner ring and a filled amber-ink camera.

### Buttons
- **Shape:** fully round, 40px tall, 16px sides, medium 0.875rem.
- **Primary:** solid selection ink with select-ink text; hover 90% opacity.
- **Secondary:** glass with ink text; hover raises.
- **Quiet:** ink-2 text, tinted on hover.
- **Danger:** alert text and ring until hovered or focused, then filled.
- **Press:** scales to 0.98. Focus: a 2px focus-amber outline, offset 2px.

### Inputs / Fields
- **Style:** 44px tall, recessed panel-2 fill, a line-strong ring, 10px corners.
- **Focus:** a 2px focus ring. **Error:** a 2px alert ring plus a message with a filled warning glyph.

### Navigation (staff)
- A glass top bar at the pane radius. The tabs (Board, Printers, Analytics, History, Poster) sit in a tinted well; the active tab is raised with ink text and a filled icon, the rest are ink-2 with regular icons. On phones they become stacked icon-over-label cells.

### Sheet
- A strong-glass native dialog with blur over a lightly blurred dark backdrop; it slides up 24px (phones) or in 28px from the right (md and up) over 280ms. It has a drag handle on phones, a round close button, the large time and finish clock, a camera photo, and a hairline-divided detail list.

## Do's and Don'ts

### Do:
- **Do** build every surface as a glass pane: translucent fill, 1px lit inner edge, soft shadow, and a solid fallback for reduced transparency.
- **Do** show state as a lamp plus a word, everywhere, with the word in ink-2 and the lamp carrying the colour.
- **Do** set text in a state colour only with its "-ink" token.
- **Do** keep one big tabular Geist number per printing card, with small grey units.
- **Do** keep selection neutral: raise plus hairline ring, or solid ink.
- **Do** design light and dark as opposites, each with its own state shades and aurora strength.
- **Do** keep the timeline's rows as the accessible tap path; the line is aria-hidden.

### Don't:
- **Don't** reintroduce LED, seven-segment, dial or other instrument faces, or the laundry-room language.
- **Don't** use status pills or coloured badges for state.
- **Don't** colour anything that isn't state, filament or a chart.
- **Don't** add a live backdrop blur to resting cards.
- **Don't** split the validated outcome palette (finished blue, fail red, cancel violet) or use it for single-series charts.
- **Don't** show staff-only file names or connection problems in demo mode or to students.
