---
name: Makerspace Printers
description: Live 3D-printer availability for the ONU makerspace, read like a laundry-room board.
colors:
  led: "#ff8a1e"
  led-green: "#3ee088"
  led-red: "#ff5c5c"
  led-ghost: "rgb(255 255 255 / 0.055)"
  window: "#0b0d0f"
  glass: "#171b1f"
  glass-2: "#232930"
  console: "#1d2227"
  console-2: "#2b3137"
  console-ink: "#f1f3ef"
  console-ink-2: "#a9b1b8"
  open: "#17824f"
  busy: "#d9711a"
  alert: "#c23434"
  idle: "#868c92"
  ground: "#dfe3de"
  panel: "#f8f9f6"
  panel-2: "#eef0eb"
  ink: "#1a1e22"
  ink-2: "#474e55"
  ink-3: "#596066"
  line: "#d0d4ce"
  line-strong: "#b2b7b0"
  select: "#1a1e22"
  select-ink: "#f8f9f6"
  series-amber: "#d9711a"
  series-1: "#2a78d6"
  series-fail: "#d03b3b"
  series-cancel: "#9a6bd0"
  grid: "#e3e5df"
  axis: "#b2b7b0"
typography:
  counter:
    fontFamily: "DSEG7, Geist Mono Variable, monospace"
    fontSize: "3.4rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  readout-time:
    fontFamily: "DSEG7, Geist Mono Variable, monospace"
    fontSize: "2.15rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  readout-word:
    fontFamily: "DSEG14, Geist Mono Variable, monospace"
    fontSize: "2.15rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
  display:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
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
  plate: "8px"
  window: "10px"
  notice: "14px"
  window-lg: "16px"
  tile: "18px"
  band: "28px"
  full: "9999px"
spacing:
  tile-pad: "12px"
  tile-gap: "12px"
  stack: "16px"
  gutter: "16px"
  sheet-pad: "20px"
  max-width: "1400px"
components:
  printer-tile:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
  control-panel:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.console-ink}"
    padding: "{spacing.tile-pad}"
  name-row:
    height: "48px"
  name-plate-glass:
    textColor: "{colors.console-ink}"
    typography: "{typography.plate}"
    rounded: "{rounded.plate}"
    padding: "4px 8px"
  name-plate-enamel:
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
    padding: "12px 10px 10px"
  console-band:
    backgroundColor: "{colors.console}"
    textColor: "{colors.console-ink}"
    rounded: "{rounded.band}"
  counter-window:
    backgroundColor: "{colors.window}"
    textColor: "{colors.led-green}"
    typography: "{typography.counter}"
    rounded: "{rounded.window-lg}"
    padding: "12px 14px"
  console-switch:
    backgroundColor: "{colors.console}"
    textColor: "{colors.console-ink-2}"
    rounded: "{rounded.full}"
    height: "48px"
    padding: "4px"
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
  button-glass:
    textColor: "{colors.console-ink-2}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 12px"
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
    height: "40px"
    padding: "0 14px 0 6px"
  chip-selected:
    backgroundColor: "{colors.console}"
    textColor: "{colors.console-ink}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 8px 0 6px"
  input:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.window}"
    height: "44px"
    padding: "0 12px"
  sheet:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.band}"
    padding: "{spacing.sheet-pad}"
  chart-card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.tile}"
    padding: "16px"
  tooltip:
    backgroundColor: "{colors.console}"
    textColor: "{colors.console-ink}"
    rounded: "{rounded.plate}"
    padding: "8px 12px"
---

# Design System: Makerspace Printers

## Overview

**Creative North Star: "The Laundry Room Board"**

Every printer is a named appliance on a wall of identical machines. Each machine is an enamel body under a dark glass control panel. The panel holds the machine's name plate, its lamp and a recessed display window, and the lit LED readout throws a little of its own colour onto the glass around it. Students already ask a washer one question, "how many minutes left?", and the board answers it the same way. A full-bleed dark console band at the top of every page is the room's "machines available" sign. On the board it holds the open count in the largest LED on screen, a row of fleet lights (one per machine), and the next print to finish. In the staff area the same band holds the tabs. The floor is a cool steel grey in daylight and near-black at night. The glass and the windows stay dark in both themes.

The world contributes four things only: type, palette, density, and one signature move, which is the lit display window on dark glass. Layout, navigation and controls stay standard web controls: segmented radio groups, chips, a select, native dialogs, tabs, tables. The appliance never becomes a costume. Nothing has a bezel, the knobs are not imitated, and the staff area keeps its plain forms and tables. Density is high but calm. Twenty machines fit on one desktop viewport because every tile has the same anatomy at the same scale.

Light in this world only ever comes from a lit LED. Green means open and amber means time and busy, in the lamp, the window, the fleet lights and the charts. Red means attention. Steel grey means unavailable. Colour always has a second carrier: lamp form, line form, and words.

**Key Characteristics:**
- Identical machine tiles: a dark glass control panel (name plate, lamp, lit window with progress segments) over an enamel body (one detail line, the loaded filament).
- Recessed display windows with seven-segment (time) or fourteen-segment (word) LED digits over their own unlit segments. Their colour spills onto the window and the glass.
- A full-bleed console band with rounded lower corners at the top of every page.
- Enamel on a cool steel-grey floor, in full light and dark themes driven by `data-theme`.
- State is carried by lamp form, line form and text as well as colour.
- Standard controls, fully round. Board selections are console-dark and wear their lamps.
- Motion with meaning: a one-time power-on flicker, a breathing lead segment while printing, a live-dot pulse.

## Colors

An appliance palette: enamel bodies, dark glass and steel console, a near-black display window, and two LED hues that carry the whole state story.

### Primary
- **Readout Amber** (#ff8a1e): the LED colour for time and busy. It sets minutes-left digits, progress segments, the next-to-finish window, busy fleet lights, the staff tab's active icon, the stale-data ring, the just-changed tile ring, the caret and selection tint, and the glow it spills. This is ONU orange used as an appliance LED. In dark mode it lifts slightly (#ff9233).
- **Readout Green** (#3ee088): the LED colour for open. It sets the "OPEN" word, the fleet counter when any machine is free, open fleet lights, and the band's faint green wash. In dark mode it is #45e690.

### Secondary
- **Lamp Green** (#17824f), **Lamp Amber** (#d9711a), **Lamp Red** (#c23434), **Lamp Steel** (#868c92): the lamp and status colours on enamel (the detail sheet, staff tables, banners). They are deeper than the LED hues so they hold contrast on light panels. Lamp Red doubles as alert text and the error-tile outline.
- **LED Red** (#ff5c5c): the window colour for the "ERR" word, and an error lamp on glass.

### Tertiary (charts)
- **Series Amber** (#d9711a): every single-series bar chart and the busiest-times heatmap use the readout amber. The heatmap ramp (`--heat-0` to `--heat-7`) runs from enamel grey to burnt amber in light mode and from graphite to pale amber in dark mode.
- **Steel series** (Ink 3, below): downtime, offline hours and reliability bars, because unavailable means steel throughout the world.
- **Outcome set**, Finished Blue (#2a78d6), Failed Red (#d03b3b), Cancelled Violet (#9a6bd0): this is the one documented exception to the in-world palette. No in-world three-hue set passed the colourblind validator, so finished, failed and cancelled stay blue, red and violet, and that set is used only for print outcomes.
- **Grid** (#e3e5df) and **Axis** (#b2b7b0): hairline chart rules.

### Neutral
- **Steel Floor** (#dfe3de): the page ground, a cool steel grey rather than paper white. At night it is #0e1012.
- **Enamel** (#f8f9f6): tile bodies, cards, chips, sheets and dialogs.
- **Recessed Enamel** (#eef0eb): table headers, inputs, info notes and skeleton bars.
- **Glass** (#171b1f) over **Glass Top** (#232930): a machine's control panel, as a top-to-bottom gradient.
- **Steel Console** (#1d2227) and **Console Raised** (#2b3137): the console band (gradient from raised to console), the status and range switches, the selected colour chip, and chart tooltips. Console Ink (#f1f3ef) and Console Ink 2 (#a9b1b8) set the text on console and glass.
- **Display Window** (#0b0d0f): readout windows only. Its unlit segments are white at 5.5% (`led-ghost`).
- **Ink** (#1a1e22), **Ink 2** (#474e55), **Ink 3** (#596066): primary text, secondary text (tile detail lines, chip labels), and tertiary text (captions, axis labels, counts, list labels). Ink 3 was darkened so it keeps 4.9:1 on the steel floor.
- **Line** (#d0d4ce) and **Line Strong** (#b2b7b0): hairline borders, and the stronger rule for control rings and dashed out-of-service outlines.
- **Select** (#1a1e22 on #f8f9f6): the ink fill for the primary button. It inverts in dark mode.

### Named Rules
**The Two LEDs Rule.** Green means open and amber means time or busy, everywhere the world shows state: lamp, window, fleet lights, progress segments and charts. Don't use either hue for decoration or for any other meaning.

**The Second Carrier Rule.** No state is shown by colour alone. Lamp form (solid for a steady state, ring for paused, struck through for offline or out of service), line form (a dashed outline for out of service, a solid alert outline for error) and a text line always accompany the hue. Fleet lights repeat the form (solid, hollow, dark) and stay `aria-hidden` because the counts beside them say the same in words.

**The On-Glass Rule.** Anything set on dark glass or the console band sits inside the `on-glass` scope. There the lamp colours remap to the LED hues, the unavailable lamp lightens, and the focus ring turns light. The same Lamp works on enamel and on glass, and focus stays visible on both.

**The One Exception Rule.** The blue, red and violet outcome set exists only because it is colourblind-safe for three categories. It never spreads to other charts or to the UI.

## Typography

**Display Font:** DSEG7 Classic Bold for digits and DSEG14 Classic Bold for words (fallback Geist Mono). These are used only inside the dark readout windows.
**Body Font:** Geist Variable (with ui-sans-serif, system-ui)
**Label/Mono Font:** Geist Mono Variable (with ui-monospace, Menlo)

**Character:** Geist is the plain voice of the labels and sentences. The LED faces are the appliance speaking. The two never trade places.

### Hierarchy
- **Counter** (DSEG7 700, 3.4rem rising to 4.75rem from 640px, line-height 1): the open count in the console band. It is the largest thing on the screen.
- **Readout** (DSEG7 and DSEG14 700, one size for times and words): the tile window. The size follows the window's width, min(2.6rem, 27.5cqw), because the widest reading (OPEN, or a 10-hour time like 12:30) is 3.6em; every tile in a row reads at the same height. In the detail sheet both faces run at 3.5rem.
- **Display** (Geist 600, 1.75rem rising to 2.5rem, line-height 1.05, -0.03em): the console's "printers open".
- **Headline** (Geist 600, 1.5rem rising to 1.75rem, -0.02em): staff page titles.
- **Title** (Geist 600, 1.25rem, -0.02em): sheet and dialog headings. Chart card titles step down to 0.9375rem at 600. The site name in the band is 1rem at 600 (-0.015em).
- **Figure** (Geist 600, 1.75rem, line-height 1, -0.02em): the one summary number in a chart card header.
- **Plate** (Geist 600, 0.9375rem, -0.01em): printer names on their name plate. It clamps to two lines and wraps anywhere.
- **Body** (Geist 400, 0.875rem): most UI text. Sheet prose runs at 0.9375rem with relaxed leading. Empty and error states cap at 60ch.
- **Detail** (Geist 400, 0.8125rem, snug): tile detail lines, hints, chart subtitles, table cells and legends. The tile's filament line is the same size at 500 in Ink.
- **Label** (Geist 500, 0.75rem): counts inside switches and chips, stacked mobile tab labels, and the live badge.
- **Numeral** (Geist with tabular figures): counts, percentages, temperatures, layers and chart ticks, so columns of numbers don't shift.
- **Identifier** (Geist Mono, 0.75rem): serials, IP addresses, access codes, firmware versions, error codes and URLs.

### Named Rules
**The Window-Only Rule.** DSEG faces appear only inside a Display Window over their own unlit "8" or "~" ghost segments. They never appear on enamel or bare glass, never set a printer's name, and never appear in staff tables.

**The Sentence-Case Rule.** All labels are sentence case at normal tracking. The only all-caps text is an LED word ("OPEN", "BUSY", "OFF", "OUT", "ERR") inside a window.

## Layout

The page is a single centred column, 1400px max, with 16px gutters on phones and 24px from 640px. The console band runs full-bleed across the top of every page with its own 1400px inner column. Its header is 64px tall (72px from 640px), with the name on the left and controls on the right. On the board the band continues with the demo notice, then the counter, the fleet-light row and the next-to-finish module. On phones these stack; from 768px the module moves to the right of the counter.

Below the band, the board's filter bar sticks to the top of the viewport as the board scrolls. It is the steel floor at 85% opacity with a 16px backdrop blur, so a phone never has to scroll back up. It has two rows: the status switch (with the sort select at the right from 768px; phones always sort open-first), then the colour chips on one full-width line that scrolls sideways and fades out at the right edge. Chips never wrap.

The machine grid has 2 columns on phones, 3 from 640px, 4 from 1024px and 5 from 1280px, with 12px gaps (16px from 640px). Tiles stretch to equal height, and the filament line pins to the tile's foot. The detail sheet is a bottom sheet (88dvh max) on phones and a 440px right-hand drawer from 768px. The staff tabs are a four-column grid of stacked icon and label tabs on phones, and an inline pill row from 640px. Staff dialogs are centred at up to 520px wide.

**The Same-Scale Rule.** Every machine tile has the same anatomy at the same size, and its name row is fixed at 48px (exactly two plate lines), so the windows across a row align whether a name takes one line or two. Never let the name row size to its content. No tile is featured, enlarged or reordered by anything other than the sort (open first, then soonest to finish).

## Elevation & Depth

The system is a hybrid. Enamel lifts off the steel floor with a soft two-part shadow and no border. Inside a machine, depth comes from material: dark glass over enamel, and a window recessed into the glass with an inset shadow. Light is the third layer. A lit readout spills its colour into the window and into the glass panel's upper corner, lamps on glass glow, and the console band carries a faint green wash at one corner and an amber wash at the other. Overlays take a heavy drop shadow over a dimmed 42% backdrop.

### Shadow Vocabulary
- **Panel** (`box-shadow: 0 1px 2px rgb(29 35 40 / 0.07), 0 14px 30px -16px rgb(29 35 40 / 0.4)`; in dark mode `0 1px 2px rgb(0 0 0 / 0.4), 0 14px 32px -16px rgb(0 0 0 / 0.8)`): tiles, cards, chips, switches and banners at rest.
- **Panel hover** (`box-shadow: 0 2px 4px rgb(29 35 40 / 0.08), 0 26px 44px -20px rgb(29 35 40 / 0.55)`): a tile lifting 2px on hover.
- **Console band** (`box-shadow: 0 18px 40px -26px rgb(10 12 14 / 0.55)`; dark mode adds a 1px white 5% inner rule at the foot): the band over the floor.
- **Window recess** (`box-shadow: inset 0 2px 5px rgb(0 0 0 / 0.55), inset 0 0 0 1px rgb(255 255 255 / 0.04)`): every display window.
- **Spill** (radial gradient of the tone at 13% on glass and 22% in the window, set by `--spill`): the readout's own light. A dim readout spills nothing.
- **LED glow** (`text-shadow: 0 0 10px color-mix(in oklab, currentColor 45%, transparent)`): lit readout digits.
- **Lamp glow** (`box-shadow: 0 0 9px 1px color-mix(in oklab, currentColor 60%, transparent)`): solid lamps and fleet lights, on glass only.
- **Just changed** (`box-shadow: 0 0 0 2px var(--led)`, fading over 2.8s): a tile whose state just changed.

### Named Rules
**The Spill Rule.** Glow comes only from a lit LED, in that LED's colour: digits, solid lamps on glass, and the spill around a window. Enamel never glows. Lamps on enamel stay flat, and nothing else carries a coloured halo.

**The Recess Rule.** Inside a machine, depth is material and tone: glass over enamel, and the window recessed into the glass. Panel shadows belong to the whole tile, not its parts.

## Shapes

The corners nest by containment. The console band is 28px at its lower corners, and so is the sheet's leading edge. Tiles, cards and dialogs are 18px. The counter's large window is 16px. Notices on the band are 14px. Tile windows and inputs are 10px. Name plates are 8px. Every button, chip, switch, tab (from 640px), lamp, fleet light and swatch is fully round. Filament swatches are 14px in tiles and 26px in the colour chips, with an inner shade so they read as little spools of colour. LED segments in the progress strip are 1px-rounded bars with 2px gaps. Chart bars are at most 24px wide, with a 4px-rounded data end and a square baseline.

**The Line-Form Rule.** A dashed line marks something outside the live, normal state: an out-of-service or offline tile (a 2px dashed inset outline), a demo-data notice, an empty filter result, or the destructive zone. A machine needing attention takes a 2px solid alert outline. Board surfaces otherwise have no border. Staff cards and tables keep a hairline.

## Components

### Printer Tile (signature)
The tile is one appliance, and the whole tile is a single button that opens the detail sheet.
- **Anatomy:** a glass control panel holds the 48px name row (a glass-tone name plate, with the lamp at top right) and the lit window: the readout, then the progress segments (20 in a tile, 28 in the sheet). The enamel body holds one detail line, then the swatch and the filament name.
- **States:** hover lifts the tile 2px onto the hover shadow over 200ms. Press settles it and scales to 0.985. Offline or out of service takes a dashed outline, and the window drops to 75% opacity. Error takes a solid alert outline and medium-weight alert detail text. Paused dims its digits to 60%, and while a print runs its lead segment breathes.
- **Motion:** tiles reorder with a position spring (stiffness 380, damping 36). When the board first loads, each readout flickers on in board order.
- **Accessibility:** the visual readout is `aria-hidden`. The button's accessible name is one spoken sentence (name, state, time left, detail, filament).

### Display Window and Readout
A near-black window, recessed and lit from behind by its own digits, holding right-aligned LED digits over their own unlit ghost segments, with the segment progress strip under it. Times use seven-segment digits and words use fourteen-segment letters. The tones are green (open), amber (busy), red (error) and dim white at 25% (offline or out). The spill follows the tone, and a dim readout spills none.

### Lamp and Fleet Lights
The lamp is a 10px dot (12px in the sheet, 8px inside the status switch). It is solid for steady states (open, printing, error), a 2px ring for paused, and a ring struck at -45 degrees for offline or out of service. On glass, the solid forms glow in their LED colour. Fleet lights are 10px-tall pills, one per machine in open-first order: solid and glowing for steady states, hollow for "yes, but", and dark for unavailable.

### Name Plate
The machine's name on an inset field with a 1px inner rule, standing in for a washer's number. On glass it is a white 7% fill with Console Ink. On enamel (sheet, staff) it is Enamel with a Line rule. It sets the printer's own label and never invents a number.

### Console Band
A full-bleed, steel-gradient band with 28px lower corners, at the top of every page. There is no title bar: the page's own content starts at the top of the band (safe-area aware). On the board it holds the counter window, the "printers open" display line with a breakdown sentence, the fleet lights with the live badge at the end of their row, and a next-to-finish module: a white 5% inset panel with its own amber window. A stale-data notice appears inside the band with an amber 40% ring. In the staff area it holds one row: the tab pill, then the theme button and a glass sign-out button (icon only on phones). The theme switch on the board lives in the footer. Demo notices are hidden for now (SHOW_DEMO_NOTICE in lib/env.ts); the live badge still says Demo.

### Buttons
- **Shape:** fully round, 40px tall, 16px side padding, 500 weight, 0.875rem.
- **Primary:** ink fill (Select) with enamel text. Hover drops opacity to 90%.
- **Secondary:** enamel with a Line Strong ring. Hover moves to recessed enamel.
- **Quiet:** Ink 2 text with no fill. Hover adds a recessed fill and Ink text.
- **Glass:** Console Ink 2 with no fill, for the console band. Hover adds a white 10% fill and Console Ink.
- **Danger:** Lamp Red text inside a 60% red ring. It fills solid red with white text only on hover or focus.
- **Press / Disabled:** press scales to 0.98. Disabled sits at 50% opacity.

### Console Switch, Chips and Tabs
The board's status filter (Open, Printing, All) and the analytics range switch are the same console switch: a steel pill sitting on the floor in `on-glass` scope. Options are 40px tall. The selected option is a white 14% fill with a 10% inner ring, and Open and Printing each wear their 8px lamp. Colour chips are 40px enamel pills holding a 26px swatch, the name and a tabular count. The selected chip turns console-dark with a small clear (X) disc. Every option carries its count, so counts are never repeated elsewhere. Staff tabs use the same language on the band: a white 5% tray, the active tab a white 14% pill with its Phosphor icon filled in Readout Amber, and the others in Console Ink 2.

### Inputs / Fields
44px tall, recessed enamel, 10px corners, a Line Strong ring. Focus thickens the ring to 2px in the focus colour. An invalid field gets a 2px Lamp Red ring and a red message with a filled warning icon. The label sits above at 500 weight, and the hint below in Ink 3.

### Sheet and Dialog
Both are native `<dialog>` elements. The sheet rises 24px from below on phones or slides in 28px from the right on desktop, over 280ms with the expo ease-out. It has a grab bar on phones and a round 36px close button. The detail sheet sets the enamel name plate and lamp in its title, then a glass panel (20px) around a large lit window (13px), then a key/value list on hairline dividers. Staff dialogs are centred enamel cards that rise over 240ms.

### Chart Card
An enamel card with a hairline border, holding a title, a subtitle, an optional single figure, a legend when there are several series, and a Chart/Table toggle. Every chart has a table view. The grid is hairline and solid. Tick labels use Ink 3 tabular numerals and never take the series colour. The tooltip is a steel console chip that shows on hover and on keyboard focus.

## Do's and Don'ts

### Do:
- **Do** keep every machine tile on the same anatomy and scale: a glass panel with a fixed 48px name row and a lit window, over an enamel body with one detail line and the filament.
- **Do** pair every state hue with a lamp form (solid, ring, struck), a line form (a dashed outline for out of service, a solid outline for error) and a text line.
- **Do** put LED digits only inside a Display Window, over their unlit ghost segments, with the accessible text supplied separately.
- **Do** set the readout's tone as the window's and panel's `--spill`, so the glass takes its light from the LED it holds.
- **Do** wrap anything on dark glass or the console band in the `on-glass` scope, so lamps become LEDs and focus rings turn light.
- **Do** use the readout amber for single-series charts and the heatmap, and steel grey (Ink 3) for downtime and offline.
- **Do** say each thing once: the window shows the state, the detail line adds what the window can't, counts live on the controls that filter by them, and the fleet lights are hidden from assistive tech because the counter sentence already says it.
- **Do** isolate destructive staff actions in their own dashed-red zone, well apart from the save row, with an outlined danger button that fills only on hover or focus and a typed-name confirmation.
- **Do** keep motion meaningful and one-shot: the power-on flicker runs once on first load, the lead segment breathes only while a print runs, the live dot pulses only while connected, and every one of them stops under reduced motion.
- **Do** use Geist Mono for machine identifiers (serials, IPs, codes, firmware) and tabular Geist numerals for counts and measurements.

### Don't:
- **Don't** show printer state with a coloured pill or by colour alone.
- **Don't** use DSEG faces outside a readout window, or set a printer's name in an LED face.
- **Don't** add glow, gradients or coloured halos to enamel, or glow anywhere that isn't a lit LED.
- **Don't** use the blue, red and violet outcome set for anything except finished, failed and cancelled.
- **Don't** label anything twice: no caption that repeats the window, and no header that restates a chip.
- **Don't** fill a destructive button at rest, or place it beside a primary action.
- **Don't** costume the appliance: no bezels, knobs or faux-hardware controls. Navigation and inputs stay standard web controls.
- **Don't** invent printer numbers. Machines are known by their physical labels.
