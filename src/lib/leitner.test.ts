import { describe, expect, it } from "vitest";
import { nextBox, studyOrder, type Box } from "./leitner";

function card(id: string, box: number, created_at = "2026-01-01T00:00:00+00:00") {
  return { id, box, created_at };
}

const ids = (cards: { id: string }[]) => cards.map((c) => c.id);

describe("nextBox", () => {
  it.each<[Box, Box]>([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ])("a correct answer moves box %i up to box %i", (from, to) => {
    expect(nextBox(from, true)).toBe(to);
  });

  it("a correct answer in box 5 leaves the card in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it.each<Box>([1, 2, 3, 4, 5])(
    "a wrong answer sends a card in box %i to box 1",
    (from) => {
      expect(nextBox(from, false)).toBe(1);
    },
  );
});

describe("studyOrder", () => {
  it("puts lower boxes first", () => {
    const cards = [card("b3", 3), card("b1", 1), card("b4", 4), card("b2", 2)];

    expect(ids(studyOrder(cards))).toEqual(["b1", "b2", "b3", "b4"]);
  });

  it("orders cards in the same box oldest first", () => {
    const cards = [
      card("newest", 2, "2026-03-01T00:00:00+00:00"),
      card("oldest", 2, "2026-01-01T00:00:00+00:00"),
      card("middle", 2, "2026-02-01T00:00:00+00:00"),
    ];

    expect(ids(studyOrder(cards))).toEqual(["oldest", "middle", "newest"]);
  });

  it("includes box 5 cards and puts them last", () => {
    const cards = [card("b5", 5), card("b1", 1), card("b3", 3)];

    expect(ids(studyOrder(cards))).toEqual(["b1", "b3", "b5"]);
  });

  it("gives an empty order for an empty list", () => {
    expect(studyOrder([])).toEqual([]);
  });

  it("does not mutate its input", () => {
    const cards = [card("b3", 3), card("b1", 1), card("b2", 2)];
    const snapshot = structuredClone(cards);

    studyOrder(cards);

    expect(cards).toEqual(snapshot);
  });

  it("gives the same order every time for the same input", () => {
    const cards = [
      card("a", 2, "2026-02-01T00:00:00+00:00"),
      card("b", 1, "2026-03-01T00:00:00+00:00"),
      card("c", 2, "2026-01-01T00:00:00+00:00"),
      card("d", 5, "2026-01-15T00:00:00+00:00"),
    ];

    expect(studyOrder(cards)).toEqual(studyOrder(cards));
    expect(ids(studyOrder(cards))).toEqual(["b", "c", "a", "d"]);
  });

  it("compares created_at as points in time, not as text", () => {
    // 12:00+02:00 is 10:00 UTC, which is earlier than 11:00 UTC,
    // even though "12:00..." sorts after "11:00..." as text.
    const cards = [
      card("later", 1, "2026-01-01T11:00:00+00:00"),
      card("earlier", 1, "2026-01-01T12:00:00+02:00"),
    ];

    expect(ids(studyOrder(cards))).toEqual(["earlier", "later"]);
  });
});
