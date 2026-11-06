# ONU Makerspace 3D Printer Dashboard

Instructions for Claude Code (and a quick orientation for anyone else). `README.md` explains the
app and how to run and deploy it; `DESIGN.md` explains the look and its rules. Follow
`DESIGN.md` for any UI change.

## Data

All data comes from the Supabase project that the printer relay writes to. The relay is a
separate repo (linked from the README); its `sql/schema.sql` creates every table, view and
permission, and its `docs/database.md` says who can read and write each.

Only the publishable key may be used in this app, never the secret key (`sb_secret_...`).

## Commands

`npm run dev`, `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`. The app always
shows the real printers, so `.env.local` needs the Supabase values to run locally.

## Rules

- **Public queries list their columns explicitly.** Print history (`print_jobs`) and access codes
  are staff-only.
- **States are never shown by color alone:** always a word and an icon too.
- **Copy:** American spelling, and no em dashes in visible text.
