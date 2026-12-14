# 06: Add, list and delete cards

**What to build:** on a deck page, the owner can add cards (front = question, back = answer), see them listed, and delete any card. There is no editing: a typo is fixed by deleting and re-adding.

**Blocked by:** 05: Deck page and delete deck

**Status:** ready-for-agent

Parent spec: `studysprint/spec.md`

The card validator's tests are written first.

- [ ] The card validator rejects an empty or whitespace-only front or back, trims input, accepts exactly 200 characters and rejects 201 for each field, and reports each field's error separately
- [ ] Adding a valid card shows it in the deck's card list, stored in box 1
- [ ] An invalid card shows inline field errors next to the form, creates nothing and keeps the typed text
- [ ] Validation is enforced on the server. A request that skips the form with invalid data is still rejected
- [ ] Card text is displayed as plain text: newlines show as line breaks, and HTML in the text appears literally and is not rendered
- [ ] Each card has a delete control that removes only that card, with no confirmation dialog
- [ ] Adding or deleting a card in a deck owned by another browser is rejected and changes nothing
- [ ] `npm test`, `npm run lint` and `npm run build` pass
