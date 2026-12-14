# 05: Deck page and delete deck

**What to build:** each deck in the list links to its own page, which only its owner can open, and the owner can delete the deck along with all of its cards.

**Blocked by:** 04: Create and list decks (the tracer bullet)

**Status:** ready-for-agent

Parent spec: `studysprint/spec.md`

- [ ] Each deck in the home page list links to its deck page
- [ ] The deck page shows the deck's name and an empty-cards state (cards arrive in a later ticket)
- [ ] Opening the deck page for a deck that doesn't exist returns a 404
- [ ] Opening the deck page for a deck owned by another browser returns a 404
- [ ] A delete-deck control removes the deck and returns the user to the home page, with no confirmation dialog
- [ ] Deleting a deck also removes all of its cards (verified in the database, with no orphaned cards)
- [ ] A delete request for a deck owned by another browser is rejected and deletes nothing
- [ ] `npm test`, `npm run lint` and `npm run build` pass
