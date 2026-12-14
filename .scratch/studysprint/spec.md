# StudySprint: flashcard decks with Leitner-box study mode

Status: ready-for-agent

## Problem Statement

I want to memorise things (vocabulary, facts, definitions) using flashcards, but I don't want to sign up for an account or pay for an app. I need a place to keep my own decks of question/answer cards, and a study mode that spends my time on the cards I'm weakest at instead of showing everything in the same order every time. Today there's no lightweight way to do that: no login, no setup, just open the page and start.

## Solution

StudySprint is a small web app where anyone can create decks, add cards (front = question, back = answer) and study a deck. Each browser sees only its own decks, identified by an anonymous cookie, so there is no login.

Study mode uses Leitner boxes. Every card lives in a box from 1 to 5, and new cards start in box 1. During a session the user sees the front of a card, reveals the back, then marks themselves "I knew it" or "I missed it". A correct answer moves the card up one box (max 5). A wrong answer sends it back to box 1. Cards in lower boxes are shown first, so weak cards get attention before strong ones. Progress is saved after every answer, so closing the tab loses nothing.

## User Stories

1. As a first-time visitor, I want to open the app and start without signing up, so that I can try it immediately.
2. As a first-time visitor, I want to see an empty deck list with a clear way to create my first deck, so that I know what to do next.
3. As a learner, I want to create a deck with a name, so that I can group related cards together.
4. As a learner, I want the deck name to be required, so that I don't end up with unlabeled decks.
5. As a learner, I want deck names limited to 100 characters, so that the deck list stays readable.
6. As a learner, I want leading and trailing whitespace trimmed from names, so that a name made only of spaces is rejected.
7. As a learner, I want two decks to be allowed to share a name, so that I'm never blocked by a naming collision.
8. As a learner, I want to see all my decks on the home page, so that I can pick one to work on.
9. As a learner, I want my newest decks to be easy to find, so that the deck I just made isn't lost in the list.
10. As a learner, I want to open a deck and see its cards, so that I can review what I've written.
11. As a learner, I want to add a card with a front and a back, so that I can build up a deck.
12. As a learner, I want the card front to be required, so that I never save a blank question.
13. As a learner, I want the card back to be required, so that I never save a card with no answer.
14. As a learner, I want the front and back limited to 200 characters each, so that cards stay short and quick to study.
15. As a learner, I want whitespace-only fronts or backs rejected, so that I can't create invisible cards.
16. As a learner, I want validation errors shown right next to the form, so that I can fix the problem without losing my place.
17. As a learner, I want my typed text kept in the form when validation fails, so that I don't have to retype it.
18. As a learner, I want newlines in a card to be preserved when it's displayed, so that I can write short multi-line answers.
19. As a learner, I want card text shown as plain text, so that pasted HTML or symbols can't break the page.
20. As a learner, I want to delete a card, so that I can remove mistakes or cards I no longer need.
21. As a learner, I want to delete a whole deck, so that I can clear out decks I'm done with.
22. As a learner, I want deleting a deck to also delete its cards, so that no orphaned cards are left behind.
23. As a learner, I want a card typo fixed by deleting and re-adding it, so that the app stays simple (there is no edit feature).
24. As a learner, I want newly added cards to start in box 1, so that new material gets studied first.
25. As a learner, I want a Study button on a deck that has cards, so that I can start a session in one click.
26. As a learner, I want a deck with no cards to show an empty state instead of a Study button, so that I'm not sent into an empty session.
27. As a learner, I want a study session to show one card at a time, so that I can focus.
28. As a learner, I want to see only the front of a card first, so that I can try to recall the answer.
29. As a learner, I want to reveal the back with one click, so that I can check my answer.
30. As a learner, I want to mark "I knew it" or "I missed it" after revealing, so that the app can track what I know.
31. As a learner, I want the grading buttons to appear only after I reveal the back, so that I can't grade without checking.
32. As a learner, I want a correct answer to move the card up one box, so that known cards are shown later.
33. As a learner, I want a card in box 5 to stay in box 5 when I get it right, so that the box never exceeds 5.
34. As a learner, I want a wrong answer to send the card back to box 1, so that I see it again early next session.
35. As a learner, I want cards in lower boxes shown first, so that my weakest cards get the most attention.
36. As a learner, I want cards within the same box shown oldest first, so that the order is predictable.
37. As a learner, I want box 5 cards still included, shown last, so that nothing is hidden from me.
38. As a learner, I want one pass through the deck per session, so that a session has a clear end.
39. As a learner, I want a missed card not to repeat within the same session, so that the session can't loop forever.
40. As a learner, I want each answer saved immediately, so that closing the tab mid-session loses nothing.
41. As a learner, I want reloading mid-session to resume sensibly, so that I'm not penalised for a refresh. Already-graded cards have moved boxes, so a new session picks up in the right order.
42. As a learner, I want a summary at the end showing how many I got right and how many I missed, so that I get a sense of how the session went.
43. As a learner, I want a link back to the deck from the summary, so that I can add more cards or study again.
44. As a returning visitor on the same browser, I want my decks and box progress to still be there, so that I can pick up where I left off.
45. As a learner, I want other browsers' decks never to appear in my list, so that my study material is private to my browser.
46. As a learner, I want opening a deck URL that I don't own or that doesn't exist to show a 404, so that I can't see or change other people's decks.
47. As a learner, I want my anonymous identity created only when I first create a deck, so that merely visiting the app stores nothing.
48. As a learner, I accept that clearing cookies or switching browser loses my decks, so that the app can stay login-free.
49. As a learner, I want grading to be applied by the server from the stored box, so that a tampered request can't push a card to an arbitrary box.
50. As a learner, I want a grade for a card I don't own to be rejected, so that I can't affect someone else's progress.
51. As the app owner, I want data to be reachable only through server code, so that the database secret never reaches the browser.
52. As the app owner, I want the database schema to live in the repo as a single SQL file that I run once, so that setup is simple and I stay in control of my Supabase project.
53. As the app owner, I want to deploy on Vercel by setting two environment variables, so that going live is quick.
54. As a developer, I want the Leitner rules, study ordering and validators to be pure functions, so that they can be tested without a database or framework.

## Acceptance Criteria

The feature is done when every item below is true. `[auto]` items are covered by Vitest tests on the pure logic module. `[manual]` items are checked by running the app, because they sit outside the tested seam.

**Identity and ownership**
- [ ] `[manual]` Opening `/` in a browser with no cookie shows an empty deck list and sets no cookie.
- [ ] `[manual]` Creating the first deck sets an httpOnly cookie holding a random UUID with a 1-year expiry. Later decks reuse it.
- [ ] `[manual]` A different browser or profile never sees the first browser's decks.
- [ ] `[manual]` Opening `/decks/<id>` or `/decks/<id>/study` for a deck that doesn't exist, or belongs to another browser, returns a 404.
- [ ] `[manual]` Grading a card in another owner's deck is rejected and leaves its box unchanged.

**Decks**
- [ ] `[manual]` Creating a deck with a valid name adds it to the list on `/`.
- [ ] `[auto]` A deck name is rejected when empty or whitespace-only, accepted at exactly 100 characters, and rejected at 101. Surrounding whitespace is trimmed.
- [ ] `[manual]` A rejected deck name shows an inline error, creates nothing and keeps the typed text in the form.
- [ ] `[manual]` Two decks with the same name can both exist.
- [ ] `[manual]` Deleting a deck removes it and all of its cards. No orphaned cards remain in the database.

**Cards**
- [ ] `[manual]` Adding a valid card shows it in the deck's card list, in box 1.
- [ ] `[auto]` A card is rejected when its front or back is empty or whitespace-only, accepted at exactly 200 characters and rejected at 201. Each field reports its own error.
- [ ] `[manual]` A rejected card shows inline field errors, creates nothing and keeps the typed text in the form.
- [ ] `[manual]` Validation is enforced on the server. A request that bypasses the form with invalid data is still rejected.
- [ ] `[manual]` Newlines in card text are shown as line breaks, and HTML in card text is shown as literal text, not rendered.
- [ ] `[manual]` Deleting a card removes only that card.

**Study session**
- [ ] `[manual]` A deck with 0 cards shows an empty state and no Study button. A deck with cards shows the Study button.
- [ ] `[manual]` A session shows only the front of the current card until the user reveals the back. The "I knew it" and "I missed it" buttons appear only after the reveal.
- [ ] `[auto]` A correct answer moves the box up by one: 1→2, 2→3, 3→4, 4→5.
- [ ] `[auto]` A correct answer in box 5 leaves the card in box 5.
- [ ] `[auto]` A wrong answer sends the card to box 1 from every box 1–5.
- [ ] `[auto]` The study order is box ascending, then oldest created first within a box. Box 5 cards come last, and an empty deck gives an empty order. The input list is not mutated.
- [ ] `[manual]` Each card is shown exactly once per session, and a missed card is not shown again in the same session.
- [ ] `[manual]` Each answer is saved immediately. After grading a card and reloading, the card is in its new box, and the next session's order reflects it.
- [ ] `[manual]` Closing the tab mid-session keeps every grade made so far.
- [ ] `[manual]` The grade request carries only the card ID and right/wrong, never a box value. The server computes the new box from the stored one.
- [ ] `[manual]` The end summary shows "X correct / Y missed", the two numbers add up to the number of cards in the session, and a link goes back to the deck.

**Secrets, schema and quality gates**
- [ ] `[manual]` `SUPABASE_SECRET_KEY` is read only in server code and never appears in client components or the browser bundle. There are no `NEXT_PUBLIC_` Supabase variables.
- [ ] `[manual]` No `.env` file is committed, and no secret is printed or logged.
- [ ] `[manual]` The committed SQL schema creates both tables, with card deletion cascading from decks, `box` defaulting to 1 and constrained to 1–5, and RLS enabled with no policies.
- [ ] `[manual]` With RLS enabled and no policies, the tables can't be read or written through the public Supabase API with an anon key.
- [ ] `[auto]` Vitest tests for the box transition, study ordering and both validators exist, were written before the logic, and pass. No test was deleted or weakened to make it pass.
- [ ] `[manual]` `npm test`, `npm run lint` and `npm run build` all pass.
- [ ] `[manual]` The app runs on Vercel with only `SUPABASE_URL` and `SUPABASE_SECRET_KEY` set. The developer does the deploy.

## Implementation Decisions

**Identity and ownership**
- Each browser is identified by an anonymous random UUID stored in an httpOnly cookie (`sameSite=lax`, `secure` in production, site-wide path, 1-year expiry).
- The cookie is created lazily, only when the user first creates a deck, because Next.js can set cookies only in Server Actions or route handlers. There is no middleware. Until a cookie exists, the deck list is simply empty.
- Decks carry an owner ID. Cards belong to a deck and inherit ownership through it. Every read and write on the server filters by the cookie's owner ID.
- A deck ID that doesn't exist or belongs to another owner returns a 404.
- There is no recovery or transfer of decks across browsers or devices, and no UI warning about it.

**Data model (described in prose; the SQL lives in a committed schema file)**
- `decks`: id (uuid), owner_id (uuid), name, created_at.
- `cards`: id (uuid), deck_id (references decks, delete cascades), front, back, box (integer, default 1, constrained to 1–5), created_at.
- Only the card's current box is stored. There is no review history, streak or stats table.
- Row-level security is enabled on both tables with no policies. Only the server, using the secret key, reads or writes data.
- The schema is a single SQL file that the developer pastes once into the Supabase SQL editor. No migration tooling and no automatic runtime table creation. The agent must not run anything against the developer's Supabase project.

**Leitner rules (the single source of truth for study behavior)**
- There are exactly 5 boxes, numbered 1 (weakest) to 5 (strongest). A card is always in exactly one box.
- A new card starts in box 1.
- A correct answer ("I knew it") moves the card up one box: new box = current box + 1, capped at 5. A correct answer in box 5 leaves the card in box 5.
- A wrong answer ("I missed it") sends the card to box 1, from any box.
- The new box is always computed on the server from the stored box. The client never supplies a box.
- Study order is box ascending (1 first, 5 last), then created_at ascending (oldest first) within a box. The order is deterministic, with no shuffling.
- There is no time component. There are no due dates, intervals or per-box review schedules. Every card in the deck is included in every session, including box 5 cards, which come last.
- A session is one pass. Each card is shown once, and a missed card is not re-queued in the same session.
- Each answer is saved immediately. Only the current box is stored, with no history.
- The box transition and the study ordering are pure functions and the primary subject of the tests.

**Modules**
- **Pure logic module (the one tested seam, no I/O):**
  - A box transition function: given the current box and whether the answer was correct, returns the new box (correct is current + 1 capped at 5, wrong is 1).
  - A study ordering function: given a deck's cards, returns them sorted by box ascending, then created_at ascending.
  - A card validator: front and back are required, trimmed, 1–200 characters each.
  - A deck validator: name is required, trimmed, 1–100 characters.
  - Validators return either the cleaned values or per-field error messages so the UI can show them inline.
- **Data access module (server-only):** a thin wrapper around the Supabase client using the secret key. It exposes list/create/delete for decks and list/create/delete for cards, plus "get one card with its owner check" and "set box". It is never imported from client components.
- **Identity module (server-only):** reads the owner cookie, and creates it when absent in a write context.
- **Server Actions:** create deck, delete deck, add card, delete card, and grade card. Each validates input on the server and scopes by the owner ID.
- **Pages:**
  - `/` shows the deck list and a create-deck form.
  - `/decks/[id]` shows the cards, an add-card form, a delete button per card, a delete-deck control and a Study button. If the deck has no cards it shows an empty state and no Study button.
  - `/decks/[id]/study` runs a session, then shows the "X correct / Y missed" summary with a link back to the deck.
- **Client-side study component:** the only part that needs client interactivity (reveal, grade, advance). It receives the ordered cards as props and calls the grade Server Action. It holds the running tally for the summary.

**Grading contract**
- The client sends only the card ID and whether the answer was correct. The server loads the card, verifies the deck belongs to the cookie's owner, applies the box transition to the stored box, and saves it. The client never sends a box value.

**Study session behavior**
- The queue is fetched and ordered once at session start. Cards added mid-session are not included. A reload re-queries, and because boxes are saved on every answer, the new order reflects earlier progress.
- A missed card is not re-queued in the same session.

**Behavior defaults**
- Mutations use Server Actions, not API routes.
- Validation errors appear inline next to the relevant field, with the user's input preserved.
- There is no pagination or limit on the number of decks or cards. Lists show everything.
- Duplicate deck names are allowed.
- There are no delete confirmation dialogs.
- Card text is plain text, with no markdown. Newlines are preserved with `whitespace-pre-wrap`, and React's default escaping handles HTML.
- There is no rate limiting or abuse protection.
- Styling is minimal Tailwind, with no stats screens or per-box counts.

**Environment and dependencies**
- Environment variables: `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, both server-only. There are no `NEXT_PUBLIC_` variables.
- Local secrets live in a gitignored env file. A committed example file holds placeholders only. Secrets are read only from `process.env` and never printed or committed.
- The only added dependency is the Supabase JavaScript client. Anything else needs the developer's approval first.
- Deployment is Vercel. The developer links the repo and sets the two environment variables there. The agent does not deploy.

## Testing Decisions

- **What makes a good test here:** a test asserts external behavior through the module's public interface, using plain input values and checking plain outputs, and it would still pass after an internal refactor. Tests must not assert on internal helpers, call counts or implementation structure. Tests are written first, before the logic. A failing test is never deleted or weakened to make it pass.
- **The one seam:** the pure logic module. It is tested with Vitest and needs no database, Next.js runtime or cookies.
- **Behaviors covered:**
  - Box transition:
    - correct from box 1 gives 2
    - correct from box 4 gives 5
    - correct from box 5 stays 5
    - wrong from any of boxes 1–5 gives 1
  - Study ordering:
    - sorts by box ascending
    - breaks ties by created_at ascending
    - keeps box 5 cards, last
    - returns an empty list for an empty deck
    - does not mutate its input
  - Card validation:
    - accepts valid input
    - rejects an empty or whitespace-only front or back
    - accepts exactly 200 characters and rejects 201
    - trims input
    - reports field-specific errors
  - Deck validation: the same pattern as card validation, with a 100-character limit.
- **Prior art:** none. The repo has no existing tests, so this establishes the pattern. The test runner is Vitest, run with `npm test`.
- **Known gaps (verified manually by running the app):**
  - owner scoping by cookie
  - the 404 for foreign or missing decks
  - the server-side grade recomputation and ownership check
  - the Server Actions and pages
  - there are no end-to-end or component tests

## Out of Scope

- Login, accounts, sharing decks, and recovering or transferring decks across browsers or devices.
- Editing cards, renaming decks, search, tags, reordering, and import/export.
- Typed-answer grading and fuzzy matching.
- Date-based spaced repetition, due dates, reminders and notifications.
- Re-queuing missed cards within a session.
- Review history, streaks, statistics, charts and per-box counts.
- Markdown or rich text on cards, and images or audio.
- Pagination, limits on deck or card counts, rate limiting and abuse protection.
- Delete confirmation dialogs.
- End-to-end, component and Server Action tests.
- Any AI or paid API usage.
- Migration tooling (Supabase CLI) and automatic runtime table creation.
- Deploying, or running anything against the developer's Supabase project, which is the developer's job.

## Further Notes

- Box 5 is not "mastered" or hidden. Those cards simply sort last.
- The anonymous-cookie model means anyone can lose their decks by clearing cookies. This is an accepted trade-off for having no login.
- Build order and ticket slicing are left to `/to-tickets`. Per `CLAUDE.md`, one ticket is implemented at a time, with a plan shown and approved before any code is written.
- No `GLOSSARY.md` or ADRs exist yet. The terms used here are the vocabulary to adopt: deck, card, box (1–5), study session, owner.
