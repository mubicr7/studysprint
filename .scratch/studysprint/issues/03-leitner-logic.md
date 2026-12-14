# 03: Leitner logic: box transition and study ordering

**What to build:** the pure-logic core of study mode, with no I/O: how a card's box changes after an answer, and in what order cards are studied. This is the single tested seam of the project. It is verifiable entirely with `npm test`.

**Blocked by:** 01: Scaffold the app and test runner

**Status:** ready-for-agent

Parent spec: `studysprint/spec.md` (see "Leitner rules")

Tests are written first, before the logic. A failing test is never deleted or weakened to make it pass.

- [ ] A correct answer moves a card up one box: 1→2, 2→3, 3→4, 4→5
- [ ] A correct answer in box 5 leaves the card in box 5
- [ ] A wrong answer sends the card to box 1 from each of boxes 1–5
- [ ] Study order is box ascending, then oldest created first within a box
- [ ] Box 5 cards are included and come last
- [ ] An empty list gives an empty order
- [ ] The ordering function does not mutate its input
- [ ] Order is deterministic (no shuffling)
- [ ] The module has no I/O and imports nothing from Next.js, Supabase or cookies
- [ ] `npm test`, `npm run lint` and `npm run build` pass
