# ONU Makerspace 3D Printer Dashboard

A web app showing the live state of the ONU Makerspace's 3D printers. Students see which
printers are open, when prints finish, the loaded filament and recent camera photos, and can
request a reservation. Staff sign in to manage printers and view usage analytics and print
history.

Live at **https://onu-3dprint.vercel.app**. The data is written to Supabase by the
[printer relay](https://github.com/Lexlogan312/Makerspace-Printer-Relay-DRAFT) running in the
makerspace.

## Features

**Public board** (`/`, no sign-in)
- Printers grouped as Open, Printing and Unavailable, with time left, progress and file name
- Filters by status and filament color, and search
- Printer details with the latest camera photo
- Reservation requests, sent to staff by email from the student's mail app

**Staff area** (`/staff`, sign-in required)
- **Printers:** add, rename, change access codes, retire or delete; set In service, Reserved or
  Out of service with a note for students; see connection problems
- **Analytics:** printer usage, busy hours, prints by outcome, relay uptime (up to 90 days)
- **History:** every print, filterable by printer and outcome

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS 4, TanStack Query, React Router, and Supabase
(database, authentication, Realtime). Hosted on Vercel.

## Getting started

Requires Node.js 22.12 or later.

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev                  # http://localhost:5173
```

| Command | Description |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Type-check and build to `dist/` |
| `npm test` | Unit and property-based tests (Vitest, fast-check) |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | Lint (oxlint) |

## Configuration

Set these in `.env.local` for development and in Vercel under **Settings → Environment
Variables** for production.

| Variable | Required | Description |
|---|---|---|
| `VITE_SUPABASE_URL` | Yes | Supabase → Project Settings → Data API → Project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Yes | The **publishable** key (`sb_publishable_…`) |
| `VITE_SITE_URL` | Yes | The site's public address, used in password emails |
| `VITE_RESERVATION_EMAIL` | No | Where reservation requests go. If unset, the request button is hidden. |

## Deployment

1. Import the repository into Vercel.
2. Add the environment variables above.
3. In Supabase → **Authentication → URL Configuration**, set the **Site URL** to the site's
   address and add `https://<site>/staff/reset-password` to **Redirect URLs**.

Every push to `main` deploys automatically.

## Database and access

The database is created by the relay repository's `sql/schema.sql`; its `docs/database.md`
describes each table. This app uses only the publishable key, and Supabase row-level security
enforces what the public and staff can read and change.

**Adding a staff member:** invite them in Supabase under **Authentication → Users** (the email
link takes them straight to choosing a password), then run in the SQL Editor:

```sql
insert into public.admins (user_id) select id from auth.users where email = '<their email>';
```

Staff can change their password from the account menu; **Forgot password** on the sign-in page
sends a reset link.

## Project structure

```
src/
  routes/board/     public board, printer details, reservation request
  routes/staff/     Printers, Analytics, History, sign-in and password pages
  components/       shared UI (cards, status, buttons and fields, charts, dialogs)
  data/             Supabase queries and Realtime subscriptions
  lib/              printer state rules, formatting, Supabase client, configuration
  index.css         design tokens for light and dark themes
DESIGN.md           visual design rules; read before changing the UI
```
