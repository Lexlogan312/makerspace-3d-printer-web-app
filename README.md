# ONU Makerspace 3D Printer Dashboard

A web app showing the live state of the ONU Makerspace's 3D printers. Students see which
printers are open, when prints finish, the loaded filament and recent camera photos, and can
request a reservation. Staff sign in to manage printers and view usage analytics and print
history.

Live at **https://onu-3dprint.vercel.app**. The data is written to Supabase by the
[printer relay](https://github.com/Lexlogan312/Makerspace-Printer-Relay) running in the
makerspace.

## Features

**Public board** (`/`, no sign-in)
- Printers grouped as Open, Printing and Unavailable, with time left, progress and file name
- Filters by status and filament color, and search
- Printer details with the latest camera photo
- Reservation requests: students fill in a short form, staff get it by email and reply to the student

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

## Deployment

1. Import the repository into Vercel.
2. Add the environment variables above.
3. In Supabase → **Authentication → URL Configuration**, set the **Site URL** to the site's
   address and add `https://<site>/staff/reset-password` to **Redirect URLs**.

Every push to `main` deploys automatically. Vercel runs the tests before building
(`buildCommand` in `vercel.json`), so a change that fails a test or the type check is never
deployed: the previous version stays live, and the failed build is listed under **Deployments**.

## Reservation emails

Students' reservation requests are emailed to staff by a Supabase Edge Function,
[`supabase/functions/request-reservation`](supabase/functions/request-reservation/), which sends
through a makerspace Gmail account. The student's ONU address is the Reply-To, so staff answer by
replying. It accepts only `@onu.edu` addresses, at most 3 requests per student a day and 20 from
everyone an hour, and keeps each request in the `reservation_requests` table (staff only, deleted
after 92 days).

One-time setup:

1. **Gmail account.** Create one for the makerspace (not a personal account). Turn on
   **2-Step Verification** (Google Account → Security), then create an **app password**
   (Security → App passwords). Store both in the makerspace password manager.
2. **Secrets.** In Supabase → **Edge Functions → Secrets**, add:

   | Name | Value |
   |---|---|
   | `GMAIL_USER` | the Gmail address |
   | `GMAIL_APP_PASSWORD` | the 16-character app password (not the account password) |
   | `RESERVATION_EMAIL` | where requests go, e.g. the technician's ONU address |

3. **Deploy the function** from this folder (the project ref is the part before `.supabase.co`
   in the Project URL):
   ```bash
   npx supabase login
   npx supabase functions deploy request-reservation --project-ref <project-ref>
   ```
   Deploy again whenever the files in `supabase/functions/` change. Changing a secret doesn't need
   a redeploy.

The database table it uses is created by the relay repository's `sql/schema.sql`.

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
sends a reset link. The invitation and reset emails use the templates in
[`supabase/templates/`](supabase/templates/), pasted into Supabase under **Authentication →
Emails → Templates**.

## Project structure

```
src/
  routes/board/     public board, printer details, reservation request
  routes/staff/     Printers, Analytics, History, sign-in and password pages
  components/       shared UI (cards, status, buttons and fields, charts, dialogs)
  data/             Supabase queries and Realtime subscriptions
  lib/              printer state rules, formatting, Supabase client, configuration
  index.css         design tokens for light and dark themes
supabase/
  functions/request-reservation/   the server function that emails reservation requests;
                                   request.ts holds the form rules and email text it shares with the site
  templates/        the staff invitation and password-reset emails (pasted into Supabase)
  config.toml       lets the function accept requests from students who aren't signed in
DESIGN.md           visual design rules; read before changing the UI
```
