# 08: Release check

**What to build:** a final pass over every acceptance criterion in the spec that automated tests don't cover, run by hand against the local app, plus a clean run of the project's checks. Anything that fails is fixed or reported, not skipped.

**Blocked by:** 07: Study a deck

**Status:** ready-for-agent

Parent spec: `studysprint/spec.md` (see "Acceptance Criteria")

- [x] Cookie behavior: no cookie and no storage on first visit, then an httpOnly UUID cookie with a 1-year expiry after the first deck is created
- [x] Two separate browsers or profiles never see each other's decks
- [x] Deck and study pages for missing or foreign deck IDs return a 404
- [x] Grading, adding a card and deleting a card or deck for another owner's data are all rejected without changing anything
- [x] Server-side validation holds when the form is bypassed, for both deck names and cards
- [ ] A full study session behaves as specified: reveal-then-grade, one pass, correct moves up, wrong resets to box 1, saved on every answer, summary at the end
- [x] The secret key appears nowhere in the built client bundle, and there are no `NEXT_PUBLIC_` Supabase variables
- [x] No env file is committed and no secret is printed or logged
- [ ] With RLS on and no policies, the tables can't be read or written through the public Supabase API with an anon key
- [x] `npm test`, `npm run lint` and `npm run build` all pass, and no test was deleted or weakened
- [x] Any failing item is listed with what failed, and nothing is marked done that wasn't checked

## Comments

### Release check, 2026-12-14

**Result: 9 of 11 items done. 2 are open, and the Vercel deploy is the developer's (see "Still open"). 1 non-blocking bug was found.**

**How it was run.** Production build (`npm run build`, then `next start` on port 3100) against the Supabase project in `.env.local`. The spec says the agent must not run anything against the developer's Supabase project, so this was done only after the developer explicitly approved it for this ticket. A throwaway script (not committed) drove it over HTTP: two independent cookie jars stood in for two browsers, plus a client with no cookie. Server Actions were called the way the browser's JavaScript calls them (`Next-Action` header plus React's own reply encoding), including raw calls with attacker-chosen arguments. Every test record was named `RC-...` and deleted afterwards (checked: 0 left). The script found 98 checks passing, 0 failing.

**Verified**
- Cookie: `GET /` with no cookie sets none. Rejected deck names (empty, whitespace-only, 101 characters, field missing) mint no cookie and create no deck. The first valid deck sets `studysprint_owner` as a UUID, `HttpOnly`, `Max-Age=31536000`, `SameSite=Lax`, `Path=/` and `Secure` (production build). The second deck reuses the cookie. The first visit renders the empty-list state. "No storage" rests on the code: it uses no `localStorage`, `sessionStorage`, `indexedDB` or `document.cookie`. A browser's storage panel was not inspected.
- A created deck appears in the list on `/`. Two cookie jars never see each other's decks (a literal second browser profile is the same mechanism to the server, since it only sees a different cookie). Missing, malformed and foreign IDs return a real 404 on `/decks/<id>` and `/decks/<id>/study`.
- Another owner's data: grading, adding a card, deleting a card and deleting a deck are all rejected (404), both for a different owner and for no cookie. A wrong deck ID for a card is rejected too. No card or box changed, and no cookie was minted. The same call shape works for the owner, so these are real ownership rejections.
- Form bypass: deck names (empty, whitespace-only, 101 characters, missing field) and cards (empty, whitespace-only, 201 characters, missing fields) are rejected on the server with per-field errors. Typed text is handed back. Exactly 100 and 200 characters are accepted, and surrounding whitespace on deck names is trimmed. Duplicate names are allowed.
- Grading is server-side: a tampered extra `box` argument is ignored, and a numeric `correct` or a string `"true"` is rejected. 1→2→3→4→5 and 5 stays 5. Wrong goes to 1 from box 1 and box 3. After grading, the next study page lists cards box ascending then oldest first, and the box is saved on every call.
- Cards: a valid card is stored in box 1 and listed as "Box 1" on the deck page. `db/schema.sql` was read and matches the spec: cascade delete from decks, `box` defaults to 1 with `check (box between 1 and 5)`, and RLS enabled with no policies.
- Rendering: HTML in card text is escaped and newlines are kept (`whitespace-pre-wrap`). The study page shows only the front before reveal, with no grade buttons in the markup. The empty deck shows no Study button.
- Deleting a deck removes its cards (0 orphans) and redirects to `/`. Deleting one card removes only that card.
- Secrets: the secret key's value is not in `.next/static`, nor anywhere under `.next`, nor in any tracked file or any commit. No client bundle mentions `NEXT_PUBLIC_` or `SUPABASE`. Only `db.ts` and `owner.ts` are server-only guarded, and no `"use client"` file imports them. Only `.env.example` is tracked, and no env file was ever committed. There is no `console.*` in `src/`, and the server log held only startup lines during the passing run. The failure path was exercised too: a server started with a fake `SUPABASE_SECRET_KEY` returned 500 for any request that reached the database, and logged only `Could not load decks: Invalid API key`. The fake key's value appeared in neither the log nor the response body. The real key was not in that log either.
- Gates: `npm test` (80 tests, 4 files), `npm run lint` and `npm run build` pass. No test file ever lost a test. The only removed line in any test file is an import that ticket 06 widened. The `it`/`test` count only grew: 8, 15, 18, 30, 41. There are no `.skip`, `.only` or `.todo`.

**Still open (not marked done)**
1. **Full study session in a real browser.** Server-side behaviour is verified above, and the session logic has unit tests (reveal-before-grade, one pass, missed card not repeated, tally adds up to the card count). Nobody has clicked through it, though. Please do one session in a browser and check:
   - "Show answer" appears first, and "I knew it" / "I missed it" appear only after it.
   - Each card shows once and a missed card does not come back.
   - Closing the tab mid-session keeps the grades made so far (reopen the study page).
   - The end shows "X correct / Y missed", the two numbers add up to the card count, and the link goes back to the deck.
   - After a rejected deck name or card, the inline error appears next to the field and the typed text is still in the field (the server hands the text back, but the browser's form reset was not observed).
   - Optional, as a sanity check on the item above that is already ticked: a second browser profile sees none of the first one's decks.

   Tip: `npm start` serves the production build with a `Secure` cookie, which Safari won't store over plain `http://localhost`. Use Chrome or Firefox, or `npm run dev`.
2. **RLS with an anon key.** `db/schema.sql` enables RLS on both tables and defines no policies, which is correct. The live project was not probed, because `.env.local` holds no anon key and none should be pasted into chat. Run this in your own terminal from the project folder. The key you type is not echoed:
   ```bash
   set -a; . ./.env.local; set +a
   read -rsp "anon/publishable key: " ANON; echo
   H=(-H "apikey: $ANON" -H "Authorization: Bearer $ANON" -H "Content-Type: application/json")
   for t in decks cards; do echo "== SELECT $t as anon"; curl -s -w '  [HTTP %{http_code}]\n' "$SUPABASE_URL/rest/v1/$t?select=*" "${H[@]}"; done
   echo "== INSERT deck as anon"; curl -s -w '  [HTTP %{http_code}]\n' -X POST "$SUPABASE_URL/rest/v1/decks" "${H[@]}" -d '{"owner_id":"00000000-0000-0000-0000-000000000000","name":"rls-probe"}'
   echo "== control: rows exist (secret key, count only)"; curl -sI "$SUPABASE_URL/rest/v1/decks?select=id" -H "apikey: $SUPABASE_SECRET_KEY" -H "Authorization: Bearer $SUPABASE_SECRET_KEY" -H "Prefer: count=exact" | grep -i content-range
   ```
   Pass means both anon SELECTs return `[]` or an error and never rows, the INSERT is refused (`401`/`403`, or "violates row-level security policy"), and the control shows at least 1 row. If the control shows 0 rows, create a deck in the app first, because an empty `[]` proves nothing. If the INSERT succeeded, RLS is off: delete the `rls-probe` row and rerun the SQL file's two `alter table ... enable row level security` lines.

3. **Vercel deploy (outside this ticket).** The spec's last acceptance item (the app runs on Vercel with only `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set) is the developer's job, and nothing was deployed.

**Bug found (not fixed, not in the spec's acceptance criteria): the no-JavaScript "Add card" form hangs.**
- **What happens:** posting the add-card form as a plain HTML form (JavaScript disabled, or submitted before the page has hydrated) creates the card, but the response never arrives. `curl -m 15` times out, and the browser would spin forever.
- **Where:** only that form. Plain no-JS posts of delete-card (200), delete-deck (303) and create-deck (200) respond normally.
- **Likely cause:** the add-card form is the only one combining `useActionState` with a bound argument (`addCardAction.bind(null, deckId)`). This looks framework-level, and the root cause was not investigated.
- **Impact:** the normal path, with JavaScript running, works (valid card created, invalid card returns inline errors).
- **Follow-up:** worth its own ticket if no-JS support matters. The spec doesn't require it.

**Other notes**
- `npm test` runs `vitest run --passWithNoTests`, so an emptied suite would still pass. Consider dropping the flag now that tests exist.
- "Tests written before the logic" can't be proven from git history: each ticket's commit contains the tests and the logic together.
- README status line was stale ("work in progress") and has been updated.
