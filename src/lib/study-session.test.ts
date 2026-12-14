import { describe, expect, it } from "vitest";
import {
  answer,
  currentCard,
  isFinished,
  reveal,
  startSession,
} from "./study-session";

function card(id: string) {
  return { id, front: `front ${id}`, back: `back ${id}` };
}

describe("startSession", () => {
  it("starts on the first card with its back hidden and nothing tallied", () => {
    const session = startSession([card("a"), card("b")]);

    expect(currentCard(session)).toEqual(card("a"));
    expect(session.revealed).toBe(false);
    expect(session.correct).toBe(0);
    expect(session.missed).toBe(0);
  });
});

describe("reveal", () => {
  it("shows the back of the same card without moving on", () => {
    const session = startSession([card("a"), card("b")]);

    const revealed = reveal(session);

    expect(revealed.revealed).toBe(true);
    expect(currentCard(revealed)).toEqual(card("a"));
  });

  it("leaves the session it was given untouched", () => {
    const session = startSession([card("a")]);

    reveal(session);

    expect(session.revealed).toBe(false);
  });
});

describe("answer", () => {
  it("a correct answer moves to the next card, back hidden, and counts one correct", () => {
    const session = reveal(startSession([card("a"), card("b")]));

    const next = answer(session, true);

    expect(currentCard(next)).toEqual(card("b"));
    expect(next.revealed).toBe(false);
    expect(next.correct).toBe(1);
    expect(next.missed).toBe(0);
  });

  it("a missed answer moves to the next card and counts one missed", () => {
    const session = reveal(startSession([card("a"), card("b")]));

    const next = answer(session, false);

    expect(currentCard(next)).toEqual(card("b"));
    expect(next.revealed).toBe(false);
    expect(next.correct).toBe(0);
    expect(next.missed).toBe(1);
  });

  it("ignores an answer given before the back was revealed", () => {
    const session = startSession([card("a"), card("b")]);

    expect(answer(session, true)).toEqual(session);
    expect(answer(session, false)).toEqual(session);
  });
});

describe("a whole session", () => {
  it("shows every card exactly once, never repeats a missed card, and tallies to the card count", () => {
    const cards = [card("a"), card("b"), card("c"), card("d")];
    const answers = [true, false, false, true];
    let session = startSession(cards);
    const shown: string[] = [];

    for (const wasCorrect of answers) {
      shown.push(currentCard(session)!.id);
      session = answer(reveal(session), wasCorrect);
    }

    expect(shown).toEqual(["a", "b", "c", "d"]);
    expect(isFinished(session)).toBe(true);
    expect(currentCard(session)).toBeNull();
    expect(session.correct).toBe(2);
    expect(session.missed).toBe(2);
    expect(session.correct + session.missed).toBe(cards.length);
  });

  it("is not finished while a card is left to answer", () => {
    const session = answer(reveal(startSession([card("a"), card("b")])), true);

    expect(isFinished(session)).toBe(false);
  });
});

describe("a finished session", () => {
  it("ignores further reveals and answers, so the tally cannot exceed the card count", () => {
    const finished = answer(reveal(startSession([card("a")])), true);

    const after = answer(reveal(finished), false);

    expect(after).toEqual(finished);
    expect(after.correct + after.missed).toBe(1);
  });
});

describe("the queue", () => {
  it("is fixed at the start: cards added to the list later are not included", () => {
    const cards = [card("a")];
    let session = startSession(cards);

    cards.push(card("added-mid-session"));
    session = answer(reveal(session), true);

    expect(isFinished(session)).toBe(true);
    expect(currentCard(session)).toBeNull();
  });

  it("is empty, and already finished, for a deck with no cards", () => {
    const session = startSession([]);

    expect(isFinished(session)).toBe(true);
    expect(currentCard(session)).toBeNull();
  });
});
