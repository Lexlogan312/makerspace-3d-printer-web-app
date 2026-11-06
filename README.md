# ONU Makerspace 3D Printer Dashboard

The live printer board for the ONU Makerspace. Students open it on their phones to see which 3D
printers are open, when prints finish, what filament is loaded, and the latest camera photo, and
can ask staff to reserve a printer. Staff sign in to manage printers and see usage analytics.

- **Public board** (`/`): no login, phone-first, updates live.
- **Staff area** (`/staff`): Printers (add, rename, reserve, out of service, retire, access
  codes, connection problems), Analytics and History. Signed-in staff also see the board with
  file-name and connection details, and quick status buttons.

The data comes from Supabase, written by the
[printer relay](https://github.com/Lexlogan312/Makerspace-Printer-Relay-DRAFT) running on the
Raspberry Pi in the makerspace. This app only ever uses the **publishable** key; the database's
access rules decide what the public and staff can read and change.

## Run it locally

```bash
npm install
cp .env.example .env.local     # then fill in the values
npm run dev                    # http://localhost:5173
```

The app always shows the real printers from Supabase. Without the Supabase values it shows a "Not
connected yet" page instead of the board.

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm test` | Unit tests (Vitest): the printer state rules and formatting |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | Lint (oxlint) |
| `npm run build` | Production build into `dist/` |

## Deploy on Vercel

1. Import this repository into Vercel. It detects Vite. `vercel.json` adds the single-page-app
   rewrite, security headers, and long caching for built files.
2. In **Project Settings > Environment Variables**, add:
   - `VITE_SUPABASE_URL`: Supabase > Project Settings > Data API > Project URL
   - `VITE_SUPABASE_PUBLISHABLE_KEY`: Supabase > Project Settings > API Keys > **Publishable** key
     (`sb_publishable_...`). Never the secret key; the app refuses to start with one.
   - `VITE_SITE_URL`: the site's public address, e.g. `https://onu-3dprint.vercel.app`
   - `VITE_RESERVATION_EMAIL`: where students' reservation requests go. Leave it out to hide
     the Request to reserve button.

   Vercel only reads these when it builds, so redeploy after changing one.
3. In **Supabase > Authentication > URL Configuration**, set the **Site URL** to the same
   address and add `https://<your-site>/staff/reset-password` to **Redirect URLs**, so
   invitation and password-reset emails work.

## Database

Run the relay repo's `sql/schema.sql` in the Supabase SQL Editor; it sets up everything this app
needs. The relay's `docs/database.md` lists every table and who can read and write it.

**Staff accounts:** invite the person under Supabase **Authentication > Users**. The invitation
link takes them straight to choosing a password. Then make them staff in the SQL Editor:

```sql
insert into public.admins (user_id) select id from auth.users where email = '<their email>';
```

Signed-in staff can change their password from the account menu (it asks for the current one);
"Forgot password" on the sign-in page emails a reset link.

## How it's organized

| Path | What it is |
|---|---|
| `src/lib/printers.ts` | The rules: what state each printer is in (open, printing, paused, offline…), ordering, counts |
| `src/lib/phase.ts` | How each state is shown: the label, the detail line, what screen readers hear |
| `src/lib/filament.ts` | Filament color names; keep in step with the relay's `FILAMENT_COLORS` |
| `src/lib/snapshots.ts` | Camera photos, and telling the relay who's watching (Realtime Presence) |
| `src/lib/hooks.ts` | Small shared hooks (current time, closing menus, dialogs) |
| `src/data/fleet.ts` | Loads the public board and keeps it live with Supabase Realtime |
| `src/data/staff*.ts` | Staff data and changes, kept live with Realtime |
| `src/data/auth.ts` | Sign-in state and who's staff |
| `src/routes/board/` | The public board: summary, filters, printer cards, details sheet, reservation requests |
| `src/routes/staff/` | Staff pages: Printers, Analytics, History, sign in, password |
| `src/components/` | Shared pieces: cards, status, buttons and fields (`ui.tsx`), charts, sheets, menus |
| `src/index.css` | Design tokens (light and dark), fonts and shared effects |

`DESIGN.md` explains the look and its rules; read it before changing the UI.

## Fonts

Geist and Geist Mono (SIL Open Font License), bundled from npm.
