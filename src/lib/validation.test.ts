import { describe, expect, it } from "vitest";
import { validateDeck } from "./validation";

describe("validateDeck", () => {
  it("accepts a valid name and returns it as the cleaned value", () => {
    expect(validateDeck({ name: "Spanish verbs" })).toEqual({
      ok: true,
      values: { name: "Spanish verbs" },
    });
  });

  it.each([
    ["empty", ""],
    ["spaces only", "     "],
    ["whitespace of every kind", " \t\n  "],
  ])("rejects a name that is %s, with an error on the name field", (_, name) => {
    const result = validateDeck({ name });

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors)).toEqual(["name"]);
    expect(result.errors.name).toMatch(/required/i);
  });

  it.each([
    ["missing", undefined],
    ["null (absent form field)", null],
    ["a number", 42],
    ["an object (e.g. an uploaded file)", { name: "x.txt" }],
    ["an array", ["Spanish"]],
  ])("rejects a name that is %s, without throwing", (_, name) => {
    const result = validateDeck({ name });

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors)).toEqual(["name"]);
  });

  it("trims surrounding whitespace from the name", () => {
    expect(validateDeck({ name: "  French  \n" })).toEqual({
      ok: true,
      values: { name: "French" },
    });
  });

  it("accepts a name of exactly 100 characters", () => {
    const name = "a".repeat(100);

    expect(validateDeck({ name })).toEqual({ ok: true, values: { name } });
  });

  it("rejects a name of 101 characters, with an error on the name field", () => {
    const result = validateDeck({ name: "a".repeat(101) });

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors)).toEqual(["name"]);
    expect(result.errors.name).toMatch(/100/);
  });

  it("measures the length after trimming, not before", () => {
    const name = "a".repeat(100);

    expect(validateDeck({ name: `   ${name}   ` })).toEqual({
      ok: true,
      values: { name },
    });
  });
});
