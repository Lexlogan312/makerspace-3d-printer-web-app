# Makerspace Printers (folder: polar-plate)

Read `PRODUCT.md` first. It holds the product facts: users, data, constraints and open decisions.

## Design work

For any UI design or frontend work in this project, use **both** skills:

- `impeccable:impeccable`
- `design-taste-frontend`

Where they disagree, `PRODUCT.md` and the user's brief win.

## Data

All data comes from the Supabase project that the backend relay writes to. The relay is a
separate repo, at `~/PycharmProjects/Makerspace Printer Relay`. Its `docs/database.md` lists
every table and view, with who can read and write each.

Only the publishable (anon) key may be used in this frontend, never the secret key.

## Commands

`npm run dev`, `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`. Add `?demo` to any
URL for synthetic data (`?live` to leave it).

## Rules

- **Public queries list their columns explicitly.** Job names are staff-only.
- **States are never colour alone.** They also show as lamp shape, text and border style.
- **No em dashes** in visible copy.
