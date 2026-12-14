# 07: Study a deck

**What to build:** the core of the product. From a deck page the owner starts a study session, sees one card at a time (front first), reveals the back, and marks "I knew it" or "I missed it". The card's Leitner box is updated and saved on every answer, and the session ends with a summary.

**Blocked by:** 03: Leitner logic: box transition and study ordering, 06: Add, list and delete cards

**Status:** ready-for-agent

Parent spec: `studysprint/spec.md` (see "Leitner rules")

- [ ] A deck with cards shows a Study button. A deck with 0 cards shows an empty state and no Study button
- [ ] The study page for a missing deck or another browser's deck returns a 404
- [ ] The queue is fetched and ordered once at session start using the Leitner ordering (box ascending, oldest first within a box, box 5 last). Cards added mid-session are not included
- [ ] A card shows only its front until the user reveals the back. The "I knew it" and "I missed it" buttons appear only after the reveal
- [ ] The grade request carries only the card ID and right/wrong, never a box value
- [ ] On grading, the server checks the card belongs to the cookie's owner, loads the stored box, applies the Leitner transition and saves immediately. A request for another owner's card is rejected and leaves the box unchanged
- [ ] Each card is shown exactly once per session, and a missed card is not shown again in the same session
- [ ] Closing the tab mid-session keeps every grade made so far, and the next session's order reflects the new boxes
- [ ] At the end, a summary shows "X correct / Y missed" (adding up to the number of cards studied) and a link back to the deck
- [ ] The secret key is used only in server code and never reaches client components
- [ ] `npm test`, `npm run lint` and `npm run build` pass
