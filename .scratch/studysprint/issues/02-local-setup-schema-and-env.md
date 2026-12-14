# 02: Local setup: schema, env vars and a running app

**What to build:** everything needed to run StudySprint locally against your own Supabase project: the SQL schema for decks and cards, written setup steps, and a confirmed local run in both dev and production mode. Applying the schema and filling in the env file are **your** steps. The agent must not run anything against your Supabase project and must never print or commit env values.

**Blocked by:** 01: Scaffold the app and test runner

**Status:** ready-for-agent

Parent spec: `studysprint/spec.md`

- [ ] A single SQL schema file is committed that creates `decks` (id uuid, owner_id uuid, name, created_at) and `cards` (id uuid, deck_id referencing decks with delete cascading, front, back, box integer defaulting to 1 and constrained to 1–5, created_at)
- [ ] The schema enables row-level security on both tables with no policies, so only the server's secret key can read or write
- [ ] The README has a local setup section covering: install, copy the example env file to a local env file, fill in `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, run the schema once in the Supabase SQL editor, start the app
- [ ] **Developer step:** you run the schema and fill in the local env file. Both tables are visible in the Supabase table editor afterwards
- [ ] The local env file is not tracked by git (`git status` shows it as ignored or absent), and no secret appears in any committed file or in any output
- [ ] `npm run dev` serves the app on localhost
- [ ] `npm run build` followed by `npm start` serves the production build on localhost
