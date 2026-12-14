# 01: Scaffold the app and test runner

**What to build:** a runnable Next.js (App Router, TypeScript) project with Tailwind and Vitest, so every later ticket starts from a green baseline. The home page is a placeholder. This is the prefactor: no product behavior yet.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

Parent spec: `studysprint/spec.md`

- [ ] `npm run dev` serves a placeholder home page styled with Tailwind
- [ ] `npm test` runs Vitest and exits successfully, even though there are no real tests yet
- [ ] `npm run lint` and `npm run build` pass with no errors
- [ ] An example env file is committed with placeholders only for `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (no `NEXT_PUBLIC_` variables)
- [ ] The git ignore rules keep real env files ignored while letting the example env file be committed (the current `.env*` pattern would also hide the example, so it needs an exception)
- [ ] No npm packages beyond the Next.js, React, TypeScript, Tailwind, ESLint and Vitest baseline are added. Anything else is asked about first, per the project rules
- [ ] Files stay under ~200 lines
