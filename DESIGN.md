# Design reference

How the dashboard looks and why, for anyone changing it. The tokens themselves (colors, glass,
shadows, radii) live in `src/index.css`, in light and dark versions.

## The idea

Frosted white glass panels floating on a pale, cool gray background, read at a glance from a
phone at the lab door. The grays do the structural work; **color only ever names a printer
state**. Dark mode is the same layout with the lights down: a neutral near-black, not a tint.

## Rules

- **Color means state, and nothing else.** Green = open, ONU orange = printing, red = needs
  attention, cool gray = unavailable (offline, reserved, out of service). The one exception is
  the keyboard focus ring and text caret, which use the orange so they stand out.
- **Two inks per state.** Each state color has a darker `-ink` twin. The bright value fills
  dots, bars and outlines; text always uses the `-ink` value so it passes contrast.
- **Never color alone.** Every state also has a word and an icon (and on status pills, the lamp's
  shape: solid, hollow when paused, struck through when unavailable).
- **Numbers don't jitter.** Every number that updates uses tabular figures. Times are a big
  figure with a small unit in `ink-3` ("34 min", "1 h 06 min").
- **Blur only where content moves behind.** Static panels are translucent with a 1px white inner
  edge and a soft cool shadow, no blur. Real backdrop blur is only on the staff top bar, the
  sticky filter bar, sheets and dialogs. Glass never sits inside glass.
- **Accessibility settings are honored.** Reduced transparency turns all glass solid; reduced
  motion turns animations off.
- **Copy:** American spelling ("canceled", "gray"), no em dashes in visible text.

## Type and shape

- **Font:** Geist everywhere; Geist Mono for codes (serials, access codes).
- **Labels:** small uppercase, 0.08em letter spacing, `ink-3` (panel and section titles).
- **Rounding** tightens as surfaces nest: dialogs and panels 24px, printer cards 20px, callouts
  16px, photos 12px, inputs 10px. Buttons, tabs, pills, chips, the search field and bars are
  fully round.

## Layout

- A centered column up to 1440px, with 12px side margins on phones (24px from `sm`, 40px from `lg`).
- **Public board:** no top bar. The summary sits at the top (four stat cards from `lg`; one
  compact card on phones), with the theme button and a small staff sign-in icon in its corner.
  From `lg` a side column shows "Next to finish" and "Filament loaded"; on phones the filament
  list becomes a row of color chips in the filters.
- **Printer sections:** Open, Printing, Unavailable, always in that order, each with a label and
  count (hidden when only one section shows). No sort control: open by name, printing by soonest
  finish, unavailable with problems first. Grid: 2 columns on phones, 3 from `sm`, 4 from `xl`.
- **Filter bar:** status switch, search and the Photos switch. It sticks to the top while
  scrolling and only turns into frosted glass while stuck.
- **Staff:** signed-in staff get a glass top bar with the tabs (Board, Printers, Analytics,
  History) on every page, the board included, plus the account menu (Signed in as, Change
  password, Sign out).

## Components

- **Printer card.** Printing printers get the full card: name and filament, the time left with
  the percentage, an orange progress bar, a detail line ("Done 9:00 PM", "Heating up"), and the
  file name under a hairline. Every other state gets a short card: name and filament, an icon
  and the state word, and a detail line if there is one (for Reserved and Out of service, the
  staff note). Cards in a section always match, so rows stay level. A card whose state just
  changed flashes an orange ring. Errors add a red outline. With Photos on, the latest camera
  photo sits under the name.
- **Printer details** open as a sheet: a bottom sheet on phones, a 440px drawer from `md`. It
  leads with the time left, then a list of details and the live photo. Staff get the quick
  status switch; students get **Request to reserve**.
- **Request to reserve** opens a dialog: name and ONU email side by side, date and optional time,
  class or project, message, then Cancel / Send request. Fields check themselves on submit; a
  failure shows the server's reason above the buttons. Once sent, the dialog becomes "Request
  sent" with a green check and the address staff will reply to.
- **Quick status switch** (staff): In service, Reserved, Out of service. In service applies at
  once; the other two ask for an optional note students will see. In the staff table it's a
  compact menu button; in the printer details, a three-part switch.
- **Staff Printers table:** Printer, Status (one line; a connection problem shows in red with
  the IP), Current job, Filament, and actions. Edit and Add printer are compact dialogs; Retire
  and Delete confirm in the dialog's footer (Delete asks for the printer's name).
- **Buttons:** fully round, 40px (44px for main form actions). Primary is near-black (inverted in
  dark); secondary is glass; quiet is text only; danger is outlined red until hovered.
- **Inputs:** 44px, 10px corners, a recessed fill with a thin ring; a 2px orange ring on focus,
  and a red ring plus a message with an icon when invalid.
- **Analytics charts** use their own series colors (blue, amber, red, purple); each chart has a
  table view.
- **Icons:** Phosphor only. The app icon and share image are the ONU logo.
