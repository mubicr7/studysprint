# 08: Release check

**What to build:** a final pass over every acceptance criterion in the spec that automated tests don't cover, run by hand against the local app, plus a clean run of the project's checks. Anything that fails is fixed or reported, not skipped.

**Blocked by:** 07: Study a deck

**Status:** ready-for-agent

Parent spec: `studysprint/spec.md` (see "Acceptance Criteria")

- [ ] Cookie behavior: no cookie and no storage on first visit, then an httpOnly UUID cookie with a 1-year expiry after the first deck is created
- [ ] Two separate browsers or profiles never see each other's decks
- [ ] Deck and study pages for missing or foreign deck IDs return a 404
- [ ] Grading, adding a card and deleting a card or deck for another owner's data are all rejected without changing anything
- [ ] Server-side validation holds when the form is bypassed, for both deck names and cards
- [ ] A full study session behaves as specified: reveal-then-grade, one pass, correct moves up, wrong resets to box 1, saved on every answer, summary at the end
- [ ] The secret key appears nowhere in the built client bundle, and there are no `NEXT_PUBLIC_` Supabase variables
- [ ] No env file is committed and no secret is printed or logged
- [ ] With RLS on and no policies, the tables can't be read or written through the public Supabase API with an anon key
- [ ] `npm test`, `npm run lint` and `npm run build` all pass, and no test was deleted or weakened
- [ ] Any failing item is listed with what failed, and nothing is marked done that wasn't checked
