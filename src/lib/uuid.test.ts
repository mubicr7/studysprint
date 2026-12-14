import { describe, expect, it } from "vitest";
import { isUuid } from "./uuid";

describe("isUuid", () => {
  it.each([
    ["a lowercase", "3f2b8c1e-9a4d-4e7b-8c2a-1d5f6a7b8c9d"],
    ["an uppercase", "3F2B8C1E-9A4D-4E7B-8C2A-1D5F6A7B8C9D"],
    ["the nil", "00000000-0000-0000-0000-000000000000"],
  ])("accepts %s UUID", (_, value) => {
    expect(isUuid(value)).toBe(true);
  });

  it.each([
    ["empty", ""],
    ["plain text", "not-a-uuid"],
    ["a number-like id", "123"],
    ["a UUID with a character missing", "3f2b8c1e-9a4d-4e7b-8c2a-1d5f6a7b8c9"],
    ["a UUID with no hyphens", "3f2b8c1e9a4d4e7b8c2a1d5f6a7b8c9d"],
    ["a UUID with non-hex characters", "3f2b8c1e-9a4d-4e7b-8c2a-1d5f6a7b8c9z"],
    ["a UUID followed by extra text", "3f2b8c1e-9a4d-4e7b-8c2a-1d5f6a7b8c9d-x"],
    ["a UUID followed by a newline", "3f2b8c1e-9a4d-4e7b-8c2a-1d5f6a7b8c9d\n"],
    ["surrounding spaces", " 3f2b8c1e-9a4d-4e7b-8c2a-1d5f6a7b8c9d "],
    ["SQL-looking input", "'; drop table decks; --"],
  ])("rejects %s", (_, value) => {
    expect(isUuid(value)).toBe(false);
  });

  it.each([
    ["undefined", undefined],
    ["null", null],
    ["a number", 42],
    ["an array", ["3f2b8c1e-9a4d-4e7b-8c2a-1d5f6a7b8c9d"]],
  ])("rejects %s", (_, value) => {
    expect(isUuid(value)).toBe(false);
  });
});
