# Staff email templates

The emails Supabase sends staff. Supabase doesn't read these files; paste each one into
**Authentication → Emails → Templates** in the Supabase dashboard, then save. Keep these files
and the dashboard in step when you change one.

| Template in Supabase | Subject | Body |
|---|---|---|
| **Invite user** | `Set up your Makerspace 3D Printers staff account` | [`invite.html`](invite.html) |
| **Reset password** | `Reset your Makerspace 3D Printers password` | [`recovery.html`](recovery.html) |

The other templates (Confirm sign up, Magic link, Change email address, Reauthentication) aren't
used: staff are only ever invited, and sign in with a password.

`{{ .ConfirmationURL }}` and `{{ .Email }}` are filled in by Supabase. Keep `{{ .ConfirmationURL }}`
as the link: it signs the person in and brings them to the dashboard, which takes them to the
set-a-password page.

They're styled like the site's sign-in page, with a dark version for email apps in dark mode. The
styles are inline, since many email apps ignore stylesheets; the logo is loaded from the live site
(`/icon-192.png`), so keep that file. To preview one, open it in a browser (the placeholders show
as written).
