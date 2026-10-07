---
name: Makerspace Printers
description: Live 3D-printer availability for the ONU makerspace, read like a laundry-room board.
colors:
  led: "#ff8a1e"
  led-green: "#3ee088"
  led-red: "#ff5c5c"
  led-ghost: "rgb(255 255 255 / 0.05)"
  window: "#121518"
  console: "#262b30"
  console-2: "#343a40"
  console-ink: "#f3f4f0"
  console-ink-2: "#b4bbc1"
  open: "#17824f"
  busy: "#d9711a"
  alert: "#c23434"
  idle: "#8b9197"
  ground: "#e9ebe6"
  panel: "#fbfbf8"
  panel-2: "#f2f3ef"
  ink: "#1b1f23"
  ink-2: "#4c535a"
  ink-3: "#646b72"
  line: "#d6d9d3"
  line-strong: "#b9bdb6"
  select: "#1b1f23"
  select-ink: "#fbfbf8"
  series-amber: "#d9711a"
  series-1: "#2a78d6"
  series-fail: "#d03b3b"
  series-cancel: "#9a6bd0"
  grid: "#e3e5df"
  axis: "#b9bdb6"
typography:
  counter:
    fontFamily: "DSEG7, Geist Mono Variable, monospace"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  readout-time:
    fontFamily: "DSEG7, Geist Mono Variable, monospace"
    fontSize: "1.9rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  readout-word:
    fontFamily: "DSEG14, Geist Mono Variable, monospace"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
  headline:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  figure:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
  plate:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  detail:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.375
  numeral:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    fontFeature: "tnum"
  label:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
  identifier:
    fontFamily: "Geist Mono Variable, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
rounded:
  segment: "1px"
  plate: "7px"
  window: "8px"
  field: "10px"
  notice: "12px"
  tile: "14px"
  dialog: "18px"
  sheet: "20px"
  full: "9999px"
spacing:
  tile-pad: "12px"
  tile-gap: "10px"
  stack: "16px"
  gutter: "16px"
  sheet-pad: "20px"
  max-width: "1400px"
components:
  printer-tile:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
  control-strip:
    backgroundColor: "{colors.panel-2}"
    padding: "{spacing.tile-pad}"
  name-row:
    height: "48px"
  name-plate:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.plate}"
    rounded: "{rounded.plate}"
    padding: "4px 8px"
  readout-window:
    backgroundColor: "{colors.window}"
    textColor: "{colors.led}"
    typography: "{typography.readout-time}"
    rounded: "{rounded.window}"
    padding: "10px 10px 8px"
  console-band:
    backgroundColor: "{colors.console}"
    textColor: "{colors.console-ink}"
    rounded: "{rounded.tile}"
    padding: "16px"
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
  button-quiet:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 16px"
  button-danger:
    textColor: "{colors.alert}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 16px"
  button-danger-hover:
    backgroundColor: "{colors.alert}"
    textColor: "#ffffff"
  chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    height: "36px"
    padding: "0 12px"
  chip-selected:
    backgroundColor: "{colors.select}"
    textColor: "{colors.select-ink}"
  input:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    height: "44px"
    padding: "0 12px"
  sheet:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.sheet}"
    padding: "{spacing.sheet-pad}"
  chart-card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.tile}"
    padding: "16px"
  tooltip:
    backgroundColor: "{colors.console}"
    textColor: "{colors.console-ink}"
    rounded: "{rounded.window}"
    padding: "8px 12px"
---

# Design System: Makerspace Printers

## Overview

**Creative North Star: "The Laundry Room Board"**

Every printer is a named appliance on a wall of identical machines. Each machine has an enamel body, a recessed control strip and a dark display window with LED digits. Students already ask a washer one question, "how many minutes left?", and the board answers it the same way. A steel console band at the top is the room's "machines available" counter, and the open count is the largest thing on the screen. Daylight is a soft off-white wall. At night the wall turns graphite and the windows stay dark.

The world contributes four things only: type, palette, density, and one signature move, which is the LED display window. Layout, navigation and controls stay the standard web ones: segmented controls, chips, a select, native dialogs, tabs, tables. The appliance never becomes a costume. Nothing has a bezel, the knobs are not imitated, and the staff area keeps its plain controls. Density is high but calm. Twenty machines fit on one desktop viewport because every tile has the same anatomy at the same scale.

The palette does real work. Green means open and amber means time and busy, both in the lamp and in the LED. Red means attention. Steel grey means unavailable. That colour always has a second carrier: the lamp's form, the line's form, and words.

**Key Characteristics:**
- Identical machine tiles: name plate and lamp over a display window, then one detail line and the loaded filament.
- Dark readout windows with seven-segment (time) or fourteen-segment (word) LED digits over their own unlit segments.
- A steel console band holds the fleet counter and the next print to finish.
- Enamel panels on a tinted ground, in full light and dark themes driven by `data-theme`.
- State is carried by lamp form, line form and text as well as colour.
- Standard controls, fully round, with ink-filled selection.

## Colors

An appliance palette: enamel and steel neutrals, a near-black display window, and two LED hues that carry the whole state story.

### Primary
- **Readout Amber** (#ff8a1e): the LED colour for time and busy. It sets minutes-left digits, progress segments, the counter's "next to finish" time, the staff nav's active underline, the just-changed tile ring, the text caret and selection tint. This is ONU orange used as an appliance LED. In dark mode it lifts slightly (#ff9233).
- **Readout Green** (#3ee088): the LED colour for open. It sets the "OPEN" word and the fleet counter when any machine is free. In dark mode it is #45e690.

### Secondary
- **Lamp Green** (#17824f), **Lamp Amber** (#d9711a), **Lamp Red** (#c23434), **Lamp Steel** (#8b9197): the status lamp colours on enamel. They are deeper than the LED hues so they hold contrast on light panels. Lamp Red doubles as alert text and the error-tile border. Lamp Amber doubles as the dashed border on demo notices.
- **LED Red** (#ff5c5c): the window colour for the "ERR" word only.

### Tertiary (charts)
- **Series Amber** (#d9711a): every single-series bar chart and the busiest-times heatmap use the readout amber. The heatmap ramp (`--heat-0` to `--heat-7`) runs from enamel grey to burnt amber in light mode and from graphite to pale amber in dark mode.
- **Steel series** (Ink 3, below): downtime, offline hours and reliability bars, because unavailable means steel throughout the world.
- **Outcome set**, Finished Blue (#2a78d6), Failed Red (#d03b3b), Cancelled Violet (#9a6bd0): this is the one documented exception to the in-world palette. No in-world three-hue set passed the colourblind validator, so finished, failed and cancelled stay blue, red and violet, and that set is used only for print outcomes.
- **Grid** (#e3e5df) and **Axis** (#b9bdb6): hairline chart rules.

### Neutral
- **Room Wall** (#e9ebe6): the page ground. It turns graphite (#15181b) at night.
- **Enamel** (#fbfbf8): tiles, cards, chips, sheets and dialogs.
- **Recessed Enamel** (#f2f3ef): the tile's control strip, table headers, inputs and info notes.
- **Steel Console** (#262b30) and **Console Raised** (#343a40): the counter band, chart tooltips, and the stale-data strip inside the band. Console Ink (#f3f4f0) and Console Ink 2 (#b4bbc1) set the text on them.
- **Display Window** (#121518): readout windows only. Its unlit segments are white at 5% (`led-ghost`).
- **Ink** (#1b1f23), **Ink 2** (#4c535a), **Ink 3** (#646b72): primary text, secondary text (tile detail lines, chip labels), and tertiary text (captions, axis labels, counts, list labels).
- **Line** (#d6d9d3) and **Line Strong** (#b9bdb6): hairline borders, and the stronger rule for control rings and dashed out-of-service outlines.
- **Select** (#1b1f23 on #fbfbf8): the ink fill for the primary button, the selected chip and the selected segment. It inverts in dark mode.

### Named Rules
**The Two LEDs Rule.** Green means open and amber means time or busy, everywhere the world shows state: the lamp, the window, the counter, the progress segments and the charts. Don't use either hue for decoration or for any other meaning.

**The Second Carrier Rule.** No state is shown by colour alone. Lamp form (solid for a steady state, ring for "yes, but" such as check the plate or paused, struck through for offline or out of service), line form (a dashed outline for out of service) and a text line always accompany the hue.

**The One Exception Rule.** The blue, red and violet outcome set exists only because it is colourblind-safe for three categories. It never spreads to other charts or to the UI.

## Typography

**Display Font:** DSEG7 Classic Bold for digits and DSEG14 Classic Bold for words (fallback Geist Mono). These are used only inside the dark readout windows.
**Body Font:** Geist Variable (with ui-sans-serif, system-ui)
**Label/Mono Font:** Geist Mono Variable (with ui-monospace, Menlo)

**Character:** Geist is the plain voice of the machines' labels and sentences. The LED faces are the appliance speaking. The two never trade places.

### Hierarchy
- **Counter** (DSEG7 700, 2.75rem rising to 3.5rem from 640px, line-height 1): the open count in the console band. It is the largest thing on the screen.
- **Readout** (DSEG7 700 at 1.9rem rising to 2.15rem for times; DSEG14 700 at 1.45rem rising to 1.6rem for words): the tile window. In the detail sheet the same faces run at 3rem and 2.25rem.
- **Headline** (Geist 600, 1.375rem rising to 1.75rem, -0.02em): the console's "printers open" and the staff page titles (1.5rem rising to 1.75rem).
- **Title** (Geist 600, 1.25rem, -0.02em): sheet and dialog headings. Chart card titles step down to 0.9375rem at 600.
- **Figure** (Geist 600, 1.75rem, line-height 1, -0.02em): the one summary number in a chart card header.
- **Plate** (Geist 600, 0.9375rem, -0.01em): printer names on their name plate. It clamps to two lines and wraps anywhere.
- **Body** (Geist 400, 0.875rem): most UI text. Sheet prose runs at 0.9375rem with relaxed leading. Empty and error states cap at 60ch.
- **Detail** (Geist 400, 0.8125rem, snug): tile detail lines, hints, chart subtitles, table cells and legends.
- **Label** (Geist 500, 0.75rem): counts inside chips, stacked mobile nav labels, and the live badge.
- **Numeral** (Geist with tabular figures): counts, percentages, temperatures, layers and chart ticks, so columns of numbers don't shift.
- **Identifier** (Geist Mono, 0.75rem): serials, IP addresses, access codes, firmware versions, error codes and URLs.

### Named Rules
**The Window-Only Rule.** DSEG faces appear only inside a Display Window over their own unlit "8" or "~" ghost segments. They never appear on enamel, never set a printer's name, and never appear in staff tables.

**The Sentence-Case Rule.** All labels are sentence case at normal tracking. The only all-caps text is an LED word ("OPEN", "BUSY", "OFF", "OUT", "ERR") inside a window.

## Layout

The page is a single centred column, 1400px max, with 16px gutters on phones and 24px from 640px. A 64px masthead carries the name on the left and controls on the right. The board stacks the console band, the filter row and the machine grid with 16px gaps (20px from 640px). The machine grid has 2 columns on phones, 3 from 640px, 4 from 1024px and 5 from 1280px, with 10px gaps (12px from 640px). Tiles stretch to equal height, and the filament line pins to the tile's foot.

On phones the colour chips scroll sideways inside a bleed, and the sort select is hidden because phones always sort open-first. The detail sheet is a bottom sheet (88dvh max) on phones and a 440px right-hand drawer from 768px. The staff nav is a four-column grid of stacked icon and label tabs on phones, and a row of 44px tabs from 640px. Staff dialogs are centred at up to 520px wide.

**The Same-Scale Rule.** Every machine tile has the same anatomy at the same size, and its name row is fixed at 48px (exactly two plate lines) so the windows across a row align whether a name takes one line or two. Never let the name row size to its content. No tile is featured, enlarged or reordered by anything other than the sort (open first, then soonest to finish).

## Elevation & Depth

The system is a hybrid: enamel panels rest on the wall with one soft ambient shadow and a hairline border, and depth inside a tile comes from tone (recessed strip, dark window). Overlays (sheets, dialogs) take a heavier drop shadow over a dimmed 42% backdrop. Text glow appears only on lit LED digits.

### Shadow Vocabulary
- **Panel** (`box-shadow: 0 1px 0 rgb(38 43 48 / 0.04), 0 8px 24px -12px rgb(38 43 48 / 0.18)`; in dark mode `0 1px 0 rgb(0 0 0 / 0.3), 0 10px 28px -14px rgb(0 0 0 / 0.7)`): tiles, the console band, cards, banners and the segmented control.
- **LED glow** (`text-shadow: 0 0 10px color-mix(in oklab, currentColor 45%, transparent)`): lit readout digits only.
- **Just changed** (`box-shadow: 0 0 0 2px var(--led)`, fading over 2.8s): a tile whose state just changed.

### Named Rules
**The Recess Rule.** Inside a machine, depth is tone, not shadow. The control strip is recessed enamel and the window is darker still.

## Shapes

The corners nest by containment. Tiles, cards and the console band are 14px. Display windows are 8px. Inputs are 10px. Name plates are 7px. Notices are 12px. Overlays are 18 to 20px. Every button, chip, segmented control, lamp and swatch is fully round. LED segments in the progress strip are 1px-rounded bars with 2px gaps. Chart bars are at most 24px wide, with a 4px-rounded data end and a square baseline.

**The Line-Form Rule.** A dashed outline marks a container that is outside the live, normal state: an out-of-service or offline tile, a demo-data notice, an empty filter result, or the destructive zone. A solid hairline is everything else.

## Components

### Printer Tile (signature)
The tile is one appliance, and the whole tile is a single button that opens the detail sheet.
- **Anatomy:** a control strip (recessed enamel, bottom hairline) holds the name row and then the display window. The name row is a fixed 48px tall, holding the name plate and the lamp at top right. That height fits a two-line plate exactly, so every window in a grid row starts on the same line: 71px from the tile's top edge on a phone (1px border, 12px padding, 48px row, 10px gap). The loading skeleton uses the same 48px row. Below the window come the progress segments (20 in a tile, 28 in the sheet). The body holds one detail line and then the swatch with the filament name.
- **States:** hover tints the enamel 3% toward ink. Press scales to 0.985. An offline or out-of-service tile takes a dashed Line Strong border and its window drops to 80% opacity. An error tile takes a Lamp Red border and medium-weight red detail text. A paused tile dims its digits to 60%.
- **Motion:** tiles reorder with a position spring (stiffness 380, damping 36).
- **Accessibility:** the visual readout is `aria-hidden`. The button's accessible name is one spoken sentence (name, state, time left, detail, filament).

### Display Window and Readout
A near-black window holding right-aligned LED digits over their own unlit ghost segments, with the segment progress strip under it. Times use seven-segment digits and words use fourteen-segment letters. The tones are green (open), amber (busy), red (error) and dim white at 25% (offline or out).

### Lamp
A 10px dot (12px in the sheet). It is solid for steady states (open, printing, error), a 2px ring for "yes, but" (check the plate, paused), and a ring struck at -45 degrees for offline or out of service.

### Name Plate
The machine's name on an inset enamel field with a hairline rule, standing in for a washer's number. It sets the printer's own label and never invents a number.

### Console Band
A steel band holding the fleet counter window (green when any machine is open, dim at "00"), the "printers open" headline with a breakdown sentence, and an amber "next to finish" window separated by a white 10% hairline. A stale-data strip appears inside the band when every printer has gone quiet.

### Buttons
- **Shape:** fully round, 40px tall, 16px side padding, 500 weight, 0.875rem.
- **Primary:** ink fill (Select) with enamel text. Hover drops opacity to 90%.
- **Secondary:** enamel with a Line Strong ring. Hover moves to recessed enamel.
- **Quiet:** Ink 2 text with no fill. Hover adds a recessed fill and Ink text.
- **Danger:** Lamp Red text inside a 60% red ring. It fills solid red with white text only on hover or focus.
- **Press / Disabled:** press scales to 0.98. Disabled sits at 50% opacity.

### Chips and Segmented Control
The status filter is a three-way segmented radio group (Open, Printing, All) inside an enamel pill, with an ink fill marking the selection. Colour chips are 36px enamel pills with a swatch, the name and a tabular count. A selected chip fills with ink and swaps its swatch for a check. Every option carries its count, so the count is never repeated elsewhere.

### Inputs / Fields
44px tall, recessed enamel, 10px corners, a Line Strong ring. Focus thickens the ring to 2px in the focus colour. An invalid field gets a 2px Lamp Red ring and a red message with a filled warning icon. The label sits above at 500 weight, and the hint below in Ink 3.

### Sheet and Dialog
Both are native `<dialog>` elements. The sheet rises 24px from below on phones or slides in 28px from the right on desktop, over 280ms with the expo ease-out. It has a grab bar on phones and a round 36px close button. The detail sheet repeats the window large, then a key/value list on hairline dividers. Staff dialogs are centred enamel cards that rise over 240ms.

### Navigation
The staff tabs use Phosphor icons with labels. The active tab is Ink with a 2px amber underline. The rest are Ink 3 and hover to Ink.

### Chart Card
An enamel card with a title, a subtitle, an optional single figure, a legend when there are several series, and a Chart/Table toggle. Every chart has a table view. The grid is hairline and solid. Tick labels use Ink 3 tabular numerals and never take the series colour. The tooltip is a steel console chip that shows on hover and on keyboard focus.

## Do's and Don'ts

### Do:
- **Do** keep every machine tile on the same anatomy and scale: name plate and lamp, window and segments, one detail line, filament.
- **Do** pair every state hue with a lamp form (solid, ring, struck), a line form (a dashed border for out of service) and a text line.
- **Do** put LED digits only inside a Display Window, over their unlit ghost segments, with the accessible text supplied separately.
- **Do** use the readout amber for single-series charts and the heatmap, and steel grey (Ink 3) for downtime and offline.
- **Do** say each thing once: the window shows the state, the detail line adds what the window can't, and counts live on the chips that filter by them.
- **Do** isolate destructive staff actions in their own dashed-red zone, well apart from the save row, with an outlined danger button that fills only on hover or focus and a typed-name confirmation.
- **Do** use Geist Mono for machine identifiers (serials, IPs, codes, firmware) and tabular Geist numerals for counts and measurements.

### Don't:
- **Don't** show printer state with a coloured pill or by colour alone.
- **Don't** use DSEG faces outside a readout window, or set a printer's name in an LED face.
- **Don't** use the blue, red and violet outcome set for anything except finished, failed and cancelled.
- **Don't** label anything twice: no caption that repeats the window, and no header that restates a chip.
- **Don't** fill a destructive button at rest, or place it beside a primary action.
- **Don't** costume the appliance: no bezels, knobs or faux-hardware controls. Navigation and inputs stay standard web controls.
- **Don't** invent printer numbers. Machines are known by their physical labels.
