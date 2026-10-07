---
name: Makerspace Printers
description: Live 3D-printer availability for the ONU makerspace, read like a laundry-room board behind frosted glass.
colors:
  led: "#cf5f08"
  led-green: "#0b8a4f"
  led-red: "#cc3030"
  led-ghost: "rgb(20 30 38 / 0.065)"
  led-dim: "rgb(20 30 38 / 0.3)"
  window: "rgb(20 30 38 / 0.055)"
  open: "#10a35d"
  busy: "#e8720f"
  alert: "#d43c3c"
  idle: "#8a9198"
  aurora-1: "rgb(62 224 136 / 0.32)"
  aurora-2: "rgb(255 138 30 / 0.26)"
  aurora-3: "rgb(90 165 255 / 0.26)"
  ground: "#eef1f0"
  panel: "rgb(255 255 255 / 0.6)"
  panel-strong: "rgb(255 255 255 / 0.78)"
  panel-solid: "#f8faf9"
  panel-2: "rgb(20 30 38 / 0.045)"
  glass-edge: "rgb(255 255 255 / 0.85)"
  tint-1: "rgb(20 30 38 / 0.05)"
  tint-2: "rgb(20 30 38 / 0.09)"
  raise: "#ffffff"
  hair: "rgb(20 30 38 / 0.08)"
  ink: "#161b20"
  ink-2: "#434b53"
  ink-3: "#586068"
  line: "rgb(20 30 38 / 0.1)"
  line-strong: "rgb(20 30 38 / 0.2)"
  select: "#161b20"
  select-ink: "#f8faf9"
  series-amber: "#e2700f"
  series-1: "#2a78d6"
  series-fail: "#d03b3b"
  series-cancel: "#9a6bd0"
  grid: "rgb(20 30 38 / 0.07)"
  axis: "rgb(20 30 38 / 0.22)"
typography:
  counter:
    fontFamily: "DSEG7, Geist Mono Variable, monospace"
    fontSize: "4.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  readout-time:
    fontFamily: "DSEG7, Geist Mono Variable, monospace"
    fontSize: "min(2.6rem, 27.5cqw)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  readout-word:
    fontFamily: "DSEG14, Geist Mono Variable, monospace"
    fontSize: "min(2.6rem, 27.5cqw)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
  display:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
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
    lineHeight: 1.5
  detail:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.375
  label:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.25
  mono:
    fontFamily: "Geist Mono Variable, ui-monospace, Menlo, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
rounded:
  segment: "1px"
  plate: "8px"
  input: "10px"
  window: "12px"
  row: "14px"
  hero-window: "16px"
  list: "20px"
  tile: "22px"
  dialog: "24px"
  filter-bar: "26px"
  console: "28px"
  full: "9999px"
spacing:
  hair: "2px"
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  3xl: "28px"
  page-max: "1400px"
components:
  printer-tile:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.tile}"
    padding: "12px"
  display-window:
    backgroundColor: "{colors.window}"
    rounded: "{rounded.window}"
    padding: "12px 10px 10px"
  name-plate:
    backgroundColor: "{colors.tint-2}"
    textColor: "{colors.ink}"
    typography: "{typography.plate}"
    rounded: "{rounded.plate}"
    padding: "4px 8px"
    height: "48px"
  console-top:
    backgroundColor: "{colors.panel-strong}"
    textColor: "{colors.ink}"
    rounded: "{rounded.console}"
    padding: "28px"
  filter-bar:
    backgroundColor: "{colors.panel-strong}"
    rounded: "{rounded.filter-bar}"
    padding: "8px"
  segmented-switch:
    backgroundColor: "{colors.tint-1}"
    rounded: "{rounded.full}"
    padding: "4px"
  segmented-switch-selected:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: "40px"
  colour-chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    height: "40px"
  colour-chip-selected:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: "40px"
  button-primary:
    backgroundColor: "{colors.select}"
    textColor: "{colors.select-ink}"
    typography: "{typography.body}"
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
  button-quiet:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "40px"
  button-quiet-hover:
    backgroundColor: "{colors.tint-2}"
    textColor: "{colors.ink}"
  button-danger:
    textColor: "{colors.alert}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "40px"
  button-danger-hover:
    backgroundColor: "{colors.alert}"
    textColor: "{colors.raise}"
  text-input:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    padding: "0 12px"
    height: "44px"
  sheet:
    backgroundColor: "{colors.panel-strong}"
    rounded: "{rounded.console}"
    width: "440px"
  dialog:
    backgroundColor: "{colors.panel-strong}"
    rounded: "{rounded.dialog}"
    padding: "24px"
    width: "520px"
  chart-card:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.tile}"
    padding: "20px"
---

# Design System: Makerspace Printers

## Overview

**Creative North Star: "The Laundry Room Behind Frosted Glass"**

The makerspace is read like a dorm laundry room: every printer is a named machine with one big display, and the question a student asks of a washer ("is it free, and when is it done?") is the question each tile answers first. The machines now sit behind frosted glass. Every surface is a translucent pane with a lit edge, floating over a fixed, soft field of the machines' own light: green, amber and daylight blue.

Each pane carries a recessed display window. By day the window is a reflective LCD, deep amber and deep green digits on a pale recess; at night it is a glowing LED on a near-black recess. Light and dark are true opposites: the day theme is pale glass on a pale ground with nothing dark left in it, the night theme is smoked glass on near-black. Only the readout's character changes between them (reflective versus emissive); the state language does not.

Density is high and even: twenty machines on one board, all the same anatomy at the same scale, so the board is scanned rather than read. Motion is sparse and meaningful: a one-time power-on flicker, a breathing lead segment while a print runs, a live dot that pulses only while connected.

**Key Characteristics:**
- Frosted glass panes (translucent fill, inset lit edge, soft shadow) over a fixed aurora of green, amber and blue light.
- One recessed display window per machine, with DSEG digits over their own unlit ghost segments.
- Green means open, amber means time and busy, everywhere.
- The readout's colour spills across its own pane from the lamp corner.
- Light and dark are true opposites; the only solid accent in either is the ink-filled primary button.
- Geist for everything outside the windows; DSEG only inside them.

## Colors

Two LED hues carry all state; everything else is glass, ink and soft light.

### Primary
- **Readout Amber** (led): Time and busy. Running prints' digits, progress segments, the "Next to finish" readouts, the active staff tab icon, caret and text selection. Day value is the reflective LCD amber, legible on a pale window; at night it becomes a bright glowing orange.
- **Readout Green** (led-green): Open. The OPEN word, the available-count counter, and the hero's spill.

### Secondary
- **Lamp Green** (open), **Lamp Amber** (busy), **Lamp Red** (alert), **Lamp Grey** (idle): The status lamps, fleet lights and live dot. Brighter than the readout hues because they are small solid dots, not text. The same colours serve both themes in role; the night theme lifts them to the LED values.
- **Readout Red** (led-red): The ERR word and error progress.

### Tertiary (charts)
- **Series Amber** (series-amber): Every single-series chart (utilisation, filament used, per-printer bars) and the heatmap ramp, which runs from a pale apricot to a burnt umber by day and inverts (dark to bright) at night.
- **Outcome Blue / Red / Violet** (series-1, series-fail, series-cancel): Finished, failed and cancelled, and nothing else. Validated as a colourblind-safe set.
- **Downtime** uses Ink 3, so a machine's absence reads as grey, not as a hue.

### Neutral
- **Daylight Ground** (ground): The page under the aurora.
- **Frosted Pane** (panel) and **Strong Pane** (panel-strong): Glass fills. Strong is for panes over moving content (console top, sticky filter bar, sheet, dialogs, tooltips).
- **Solid Pane** (panel-solid): The fallback fill when transparency is reduced.
- **Lit Edge** (glass-edge): The 1px inset highlight that makes a pane read as glass.
- **Tint 1 / Tint 2** (tint-1, tint-2): Recessed fields on glass: the switch track, the "Next to finish" list, name plates, hovers.
- **Raise** (raise): The lifted, selected segment of a switch or chip.
- **Hairline** (hair): Dividers inside a pane, such as the line between a tile's control area and its body.
- **Ink / Ink 2 / Ink 3** (ink, ink-2, ink-3): Primary text, secondary text, captions and axes.
- **Recess** (panel-2): Inputs and table headers.

At night the neutrals flip: the ground is near-black (#090b0e), panes are smoked (rgb(30 35 42 / 0.5)), the solid fallback is #171b20, ink becomes #eceeea, the window darkens to rgb(0 0 0 / 0.42), and tints and hairlines become white at low alpha. The full night set is in the sidecar's `themes.dark`.

### Named Rules
**The Two LEDs Rule.** Green means open and amber means time or busy, in lamps, windows, fleet lights, progress segments and charts. Neither hue is used for decoration or another meaning.

**The True Opposites Rule.** Light and dark are inversions, not a light page with dark islands. In light mode nothing is dark except text and the primary button: windows are pale recesses, panes are white glass, the counter sits in a pale window. In dark mode nothing is pale except text.

**The Second Carrier Rule.** No state is shown by colour alone. Lamp form (solid for a steady state, a ring for paused, struck through for offline or out of service), tile outline (dashed for out of service, solid alert for error) and a text line always accompany the hue. Fleet lights repeat the form (solid, hollow, faint) and stay hidden from assistive tech because the count sentence says the same.

**The Same Lamps Rule.** A lamp is the same colour on every surface in a theme. There is no per-surface remapping.

**The One Exception Rule.** The blue, red and violet outcome set exists only because it is colourblind-safe for three categories. It never spreads to other charts or the UI.

## Typography

**Display Font:** Geist Variable (with ui-sans-serif, system-ui)
**Label/Mono Font:** Geist Mono Variable, for machine identifiers (serials, IPs, codes) in the staff area
**Readout Faces:** DSEG7 Classic Bold for times and counts, DSEG14 Classic Bold for words (OPEN, OFF, OUT, ERR)

**Character:** A quiet, tight-tracked grotesque for everything people read, and real segment faces for everything a machine displays. The two never cross.

### Hierarchy
- **Counter** (DSEG7 700, 3.4rem on phones, 4.75rem from sm): The available count in the hero window.
- **Readout** (DSEG7 or DSEG14 700, min(2.6rem, 27.5cqw)): Every tile window, for OPEN and times alike, sized to its container so the widest reading fits. The sheet's readout is 3.5rem; the "Next to finish" readouts are 1.3rem.
- **Display** (600, 1.75rem on phones, 2.5rem from sm, line-height 1.05, -0.03em): "printers open" beside the counter.
- **Headline** (600, 1.5rem to 1.75rem, -0.02em): Staff page titles.
- **Title** (600, 1.25rem, -0.02em): Sheet and dialog titles; chart cards use 0.9375rem semibold.
- **Plate** (600, 0.9375rem, -0.01em): Printer names on their plate, up to two lines.
- **Body** (400, 0.875rem): Controls, list rows, sheet rows. Prose caps at 60ch.
- **Detail** (400, 0.8125rem): The tile's detail line, filament line, hints and chart captions.
- **Label** (500, 0.75rem): Counts on switches, the live badge, progress percentages, tabular.

### Named Rules
**The Window-Only Rule.** DSEG faces appear only inside a display window, over their own unlit "8" or "~" ghost segments, with accessible text supplied separately. They never set a printer's name or appear on bare glass or in tables.

**The Sentence-Case Rule.** Labels are sentence case at normal tracking. The only all-caps text is an LED word inside a window.

**The Tabular Rule.** Counts, percentages and measurements use tabular Geist numerals.

## Layout

Everything sits in a centred column up to 1400px wide, inset 12px on phones and 24px from sm.

- **Top of page:** a floating frosted panel inset from the page edge (12px on phones, 24px from sm, respecting the safe area), with no title bar. The page's own content starts at the top: the availability hero on the board, the tab bar in the staff area.
- **Board hero:** the counter window, "printers open" and its breakdown; below them the fleet lights (one per machine, in board order) ending in the live badge; to the right from md (stacked on phones) a "Next to finish" list of up to three running prints, two on phones. Every row in that list is a button that opens that printer.
- **Filters:** a sticky floating bar (8px from the top) holding a three-way segmented switch (Open, Printing, All, each with its count), the sort select from md, and the filament colour chips on one sideways-scrolling row that fades out at its right edge.
- **Board grid:** 2 columns on phones, 3 from sm, 4 from lg, 5 from xl; 12px gaps on phones, 16px from sm.
- **Tile anatomy:** a control area (name row, then the window) over a body (detail line, then filament and progress %). The name row is fixed at 48px, exactly two plate lines, so windows align across a row.
- **Sheet:** a bottom sheet up to 88dvh on phones; a right-side drawer 440px wide from md.
- **Staff area:** the same top panel holding the tabs (a four-up grid of stacked icon-and-label tabs on phones, an inline pill row from sm), then pages with 24px gaps; analytics charts in two columns with the heatmap full width.

**The Same-Scale Rule.** Every tile has the same anatomy at the same size. No tile is featured, enlarged or reordered by anything other than the sort (open first, then soonest to finish).

## Elevation & Depth

Depth is glass over light. Panes float on the aurora with a soft two-layer shadow and an inset lit edge; inside a pane, depth is tone (tints and recessed windows), never a second shadow. The aurora is fixed and soft enough that panes look frosted without a live blur, so a real backdrop blur is reserved for panes with something moving behind them.

### Shadow Vocabulary
- **Pane** (`inset 0 0 0 1px var(--glass-edge), var(--shadow)`; day shadow `0 1px 2px rgb(20 35 45 / 0.05), 0 14px 34px -16px rgb(20 40 55 / 0.28)`): Every glass surface at rest.
- **Pane lifted** (`inset 0 0 0 1px var(--glass-edge), var(--shadow-hover)`): Tiles on hover, with a 2px rise.
- **Window recess** (day `inset 0 1px 3px rgb(20 30 38 / 0.12), inset 0 0 0 1px rgb(20 30 38 / 0.05)`; night deeper and darker): Display windows.
- **Readout glow** (`text-shadow: 0 0 10px color-mix(currentColor var(--glow), transparent)`): Lit digits; glow is 22% by day and 50% at night.
- **Lamp glow** (`0 0 9px 1px color-mix(currentColor var(--glow), transparent)`): Solid lamps, fleet lights and the live dot.
- **Raised segment** (`0 1px 3px rgb(15 25 35 / 0.16)`): The selected switch segment and active staff tab.
- **Changed** (a 2px amber ring fading over 2.8s): A tile whose state just changed.

### Named Rules
**The Glass Material Rule.** Every surface is a pane: translucent fill, inset lit edge, soft shadow. Panes over moving content use the strong fill. A backdrop blur (22px, saturate 1.7) is used only on the sticky filter bar, the sheet, dialogs and chart tooltips. Under reduced transparency every pane falls back to the solid fill, the blur is dropped and the aurora is hidden.

**The Aurora Rule.** Behind every pane is one fixed field of soft light: green at the top left, amber at the top right and lower left, blue at the bottom right. It never scrolls and nothing else in the page draws background light.

**The Spill Rule.** A readout's colour lights its own pane from the corner where its lamp sits (14% at the corner, gone by 72%) and backlights its window (16%). The tile's spill is its readout tone; the board hero's spill is green; dim readouts throw none. Glow comes only from lit LEDs and lamps, in their own colour.

## Shapes

Soft, nested corners that step down from the outside in: the console panel and sheet (28px), filter bar (26px), dialog (24px), tile and chart card (22px), the "Next to finish" list (20px), hero window (16px), list rows (14px), tile window (12px), inputs (10px), name plate (8px), progress segments (1px). Buttons, chips, switches and dots are fully round.

**The Line-Form Rule.** A dashed line marks something outside the live, normal state: an out-of-service or offline tile (2px dashed inset outline), demo-data notices and an empty filter result. A machine needing attention takes a 2px solid alert outline. Glass surfaces otherwise have no border; their edge is the lit inset.

## Components

### Printer Tile (signature)
One pane per machine, 22px corners, the readout's spill in its top-right corner.
- **Control area:** a fixed 48px name row (name plate left, lamp right), then the display window: readout right-aligned in a 40px (48px from sm) container, a 20-segment progress strip below.
- **Body:** separated by a hairline; the detail line ("Ready to print", "Done around 10:34 PM", "Paused at 66%") and the filament swatch and name. Progress % sits at the end of the filament line while printing or preparing, and is hidden when paused (the detail line says it).
- **States:** open (green OPEN), printing and preparing (amber time, breathing lead segment), paused (amber time at 60% opacity, ring lamp), error (red ERR, solid alert outline), offline and out of service (dim OFF or OUT, struck lamp, dashed outline, window at 75%). Finished, failed and cancelled printers show as open; there is no "check the plate" state.
- **Hover / Press:** rises 2px with the lifted shadow; presses to 98.5%.

### Display Window and Readout
A recessed window, pale by day and near-black at night, backlit by its own spill. DSEG digits sit over their ghost segments; the progress strip is 20 segments (28 in the sheet), 5px tall with 2px gaps, unlit segments in Tint 2.

### Lamp and Fleet Lights
10px dots (8px in the switch, 12px in the sheet). Solid and glowing for open, busy and error; a 2px ring for paused; a struck ring for offline or out of service. Fleet lights are 10px-tall pills in the same forms, offline ones faint.

### Name Plate
The printer's name on a Tint 2 plate with a hairline inset ring, 8px corners, semibold, clamped to two lines. Never an LED face.

### Console Top and Hero
The floating strong-glass panel at the top of each page, 28px corners. On the board it holds the hero with a green spill: the counter window, the display line, the fleet lights and live badge, and the "Next to finish" list (Tint 1 field with a hairline ring, rows with a small amber readout window, name and "Done around" time).

### Filter Bar, Segmented Switch and Colour Chips
- **Bar:** sticky strong glass with blur, 26px corners, 8px padding.
- **Switch:** a Tint 1 track with hairline ring; segments 40px tall, each with its lamp and count; the selected segment is raised (white by day, light smoke at night) with the raised-segment shadow.
- **Chips:** 40px glass pills with a 26px filament swatch, name and count; selected chips take the raise fill, the pane shadow, an inset ink ring and a clear button.

### Buttons
- **Shape:** fully round, 40px tall, 16px horizontal padding, 0.875rem medium.
- **Primary:** ink-filled (dark ink with pale text by day, pale ink with dark text at night). The one solid action accent in either theme.
- **Secondary:** a glass pill that takes the raise fill on hover.
- **Quiet / Glass:** text only in Ink 2, a tint on hover.
- **Danger:** alert text with an alert ring at 60%; fills alert only on hover or focus.
- **Press:** 98% scale. **Focus:** 2px ink outline, 2px offset.

### Inputs / Fields
44px tall, 10px corners, recess fill with a strong-line ring; focus thickens the ring to 2px ink; invalid fields take a 2px alert ring and an inline icon message.

### Sheet and Dialog
Native dialogs on strong glass with blur. The sheet is a bottom sheet (28px top corners, grab handle) on phones and a right drawer (28px left corners) from md; the dialog is centred, 520px, 24px corners. The backdrop is a 28% dark scrim with a 6px blur. Sheets slide up (or in from the right) over 280ms.

### Navigation (staff tabs)
In the console panel: a Tint 1 track; tabs stack icon over label on phones (56px tall, 14px corners) and sit inline as 40px pills from sm. The active tab is raised and its icon fills in readout amber.

### Chart Card
A pane with 22px corners, 20px padding, a 0.9375rem title, an optional large figure, and a table toggle. Grid hairlines and axis text use the text tokens, never the series colour; tooltips are strong glass with blur.

## Do's and Don'ts

### Do:
- **Do** build every surface as a glass pane (translucent fill, inset lit edge, soft shadow) and give every one a solid fallback under reduced transparency.
- **Do** reserve backdrop blur for panes with content moving behind them: the sticky filter bar, the sheet, dialogs and chart tooltips.
- **Do** keep every tile on the same anatomy and scale: a fixed 48px name row, a 12px-cornered window with the readout at min(2.6rem, 27.5cqw), a hairline, then the detail and filament lines.
- **Do** set the readout's tone as its pane's spill, so the glass takes its light from the LED it holds; the board hero spills green.
- **Do** make light and dark true opposites: pale windows and pale glass by day, dark windows and smoked glass at night.
- **Do** pair every state hue with a lamp form, a line form and a text line.
- **Do** use the readout amber for single-series charts and the heatmap, and Ink 3 for downtime.
- **Do** keep motion one-shot or tied to a live fact: the power-on flicker runs once, the lead segment breathes only while printing, the live dot pulses only while connected, and all of it stops under reduced motion.
- **Do** use Geist Mono for machine identifiers and tabular Geist numerals for counts and measurements.

### Don't:
- **Don't** leave any dark surface in light mode, such as a dark window, dark band or dark panel; the primary button is the only solid ink fill.
- **Don't** show printer state with a coloured pill or by colour alone.
- **Don't** use DSEG faces outside a display window, or set a printer's name in an LED face.
- **Don't** add glow or coloured light anywhere it doesn't come from a lit LED, a lamp, a readout's spill or the aurora.
- **Don't** add a live blur to static panes; the aurora is soft enough that they read as frosted without one.
- **Don't** use the blue, red and violet outcome set for anything except finished, failed and cancelled.
- **Don't** label anything twice: no caption that repeats the window, and no header that restates a chip.
- **Don't** fill a destructive button at rest, or place it beside a primary action.
- **Don't** invent printer numbers. Machines are known by their physical labels.
