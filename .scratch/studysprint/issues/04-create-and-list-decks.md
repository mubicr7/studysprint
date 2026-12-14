# 04: Create and list decks (the tracer bullet)

**What to build:** the first complete path through every layer: a visitor opens the home page, creates a deck, and sees it listed, with decks private to their browser through an anonymous cookie. This proves the database connection, the identity model and the validation pattern that later tickets reuse.

**Blocked by:** 02: Local setup: schema, env vars and a running app

**Status:** ready-for-agent

Parent spec: `studysprint/spec.md`

The deck validator's tests are written first.

- [ ] The deck validator rejects an empty or whitespace-only name, trims surrounding whitespace, accepts exactly 100 characters and rejects 101, and returns a field-specific error
- [ ] Database access goes through a server-only module that reads `SUPABASE_URL` and `SUPABASE_SECRET_KEY` from `process.env`. It is never imported from a client component
- [ ] Opening the home page with no cookie shows an empty deck list and sets no cookie
- [ ] Creating the first deck sets an httpOnly cookie holding a random UUID (`sameSite=lax`, `secure` in production, site-wide path, 1-year expiry). Later decks reuse it
- [ ] Creating a deck with a valid name adds it to the list, newest first
- [ ] An invalid name shows an inline error next to the form, creates nothing and keeps the typed text in the form
- [ ] Validation is enforced on the server. A request that skips the form with invalid data is still rejected
- [ ] Two decks with the same name can both exist
- [ ] Every deck query is filtered by the cookie's owner ID. A second browser or profile sees none of the first browser's decks
- [ ] `npm test`, `npm run lint` and `npm run build` pass
