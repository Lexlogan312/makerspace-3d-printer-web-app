# Makerspace Printers

The live printer board for the ONU Makerspace. Students open it from the QR code at the door
to see which 3D printers are open, when prints finish, and what filament is loaded. Staff sign
in to manage printers and see usage analytics.

- **Public board** (`/`): no login. Phone-first and updates live.
- **Staff area** (`/staff`): printers (add, rename, maintenance, retire, access codes,
  connection problems), analytics, print history, and the printable door poster.

The data comes from Supabase, written by the
[printer relay](https://github.com/Lexlogan312/Makerspace-Printer-Relay-DRAFT) running on the
Raspberry Pi in the makerspace. This app only ever uses the **publishable** key. Row-level
security in the database decides what the public and staff can read and change.

## Run it locally

```bash
npm install
cp .env.example .env.local     # then fill in the two Supabase values
npm run dev                    # http://localhost:5173
```

With no `.env.local`, the app runs in **demo mode**, with made-up printers and a "Demo data"
banner on every screen. You can also add `?demo` to any URL to see it (and `?live` to go back),
which is handy for presentations and staff training.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm test` | Unit tests (printer state rules, sorting, formatting) |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | Lint (oxlint) |
| `npm run build` | Production build into `dist/` |

## Deploy on Vercel

1. Import this repository into Vercel. It detects Vite. `vercel.json` adds the single-page-app
   rewrite, security headers, and long caching for built assets.
2. In **Project Settings > Environment Variables**, add:
   - `VITE_SUPABASE_URL`: Supabase > Project Settings > Data API > Project URL
   - `VITE_SUPABASE_PUBLISHABLE_KEY`: Supabase > Project Settings > API Keys > **Publishable** key
     (`sb_publishable_...`). Never the secret key; the app refuses to start with one.
   - `VITE_SITE_URL`: the site's public address, for example `https://makerspace-printers.vercel.app`
3. In **Supabase > Authentication > URL Configuration**, set the **Site URL** to the same
   address and add `https://<your-site>/staff/reset-password` to **Redirect URLs**, so
   password-reset emails work.
4. Print the door poster from **Staff > Poster** once `VITE_SITE_URL` is set.

## Database requirements

Run the relay repo's `sql/` migrations `01` through `08` in order (each is safe to re-run). The
app depends on:
- **Public reads:** `printers` and `printer_status`, with Realtime turned on for both.
- **Staff-only views:** the analytics views from `02` and `04`.
- **Filament columns:** from `05`.
- **`add_printer` function:** from `06`.
- **Camera photos:** `printer_status.snapshot_at` and the `printer-snapshots` bucket from `07`, and the faster photos while a printer's details are open use Realtime Presence on the `camera-watch` channel (no SQL needed).
  Photos are public (students check their builds). The board reads `snapshot_at`, so run `07` before deploying this version.

`06` also removes job names from the public status table, so the relay must be updated first.

Staff accounts: create the user under Supabase **Authentication > Users**, then run
`insert into public.admins (user_id) values ('<their user id>');` in the SQL editor.

## How it works

| Path | What it is |
|---|---|
| `src/lib/printers.ts` | The rules: what state each printer is in (open, check plate, printing, offline…), sorting, counts |
| `src/lib/phase.ts` | How each state is shown: the LED window text, the detail line, what screen readers hear |
| `src/data/fleet.ts` | Loads the public board and keeps it live with Supabase Realtime |
| `src/data/staff.ts` | Staff data: printers, discovery, heartbeats, history, analytics, and changes |
| `src/data/demo*.ts` | The synthetic demo data (only used in demo mode) |
| `src/routes/board/` | The public board: counter band, filters, printer tiles, detail sheet |
| `src/routes/staff/` | Staff pages: printers, analytics, history, door poster, sign in |
| `src/charts/charts.tsx` | Small chart kit for analytics, each chart with a table view |
| `src/index.css` | Design tokens (light and dark), fonts, and shared effects |

Design notes:
- **The look:** a laundry room. Each printer is a machine with an LED readout of the minutes
  left, and a green lamp means open.
- **Never colour alone:** state is shown by lamp shape, text and border style too.
- **Themes:** light and dark modes follow the device by default and can be switched from the footer.
- **Motion:** respects the reduce-motion setting.
- **Finished means open:** a printer that finished, failed or was cancelled shows as open.

## Fonts

Geist and Geist Mono (SIL Open Font License) are bundled from npm. The LED readouts use DSEG7
and DSEG14 by Keshikan (SIL Open Font License); see `src/assets/fonts/DSEG-LICENSE.txt`.
