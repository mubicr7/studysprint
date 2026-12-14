import { describe, expect, it } from "vitest";
import { validateCard, validateDeck } from "./validation";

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

describe("validateCard", () => {
  it("accepts a valid card and returns the cleaned front and back", () => {
    expect(validateCard({ front: "Hola", back: "Hello" })).toEqual({
      ok: true,
      values: { front: "Hola", back: "Hello" },
    });
  });

  it.each([
    ["empty", ""],
    ["spaces only", "     "],
    ["whitespace of every kind", " \t\n  "],
  ])("rejects a front that is %s, with an error on the front field only", (_, front) => {
    const result = validateCard({ front, back: "Hello" });

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors)).toEqual(["front"]);
    expect(result.errors.front).toMatch(/required/i);
  });

  it.each([
    ["empty", ""],
    ["spaces only", "     "],
    ["whitespace of every kind", " \t\n  "],
  ])("rejects a back that is %s, with an error on the back field only", (_, back) => {
    const result = validateCard({ front: "Hola", back });

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors)).toEqual(["back"]);
    expect(result.errors.back).toMatch(/required/i);
  });

  it("reports both fields' errors at once when both are invalid", () => {
    const result = validateCard({ front: "  ", back: "" });

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors).sort()).toEqual(["back", "front"]);
  });

  it("trims surrounding whitespace from both fields", () => {
    expect(validateCard({ front: "  Hola \n", back: "\t Hello  " })).toEqual({
      ok: true,
      values: { front: "Hola", back: "Hello" },
    });
  });

  it("keeps newlines inside the text", () => {
    expect(validateCard({ front: "Line 1\nLine 2", back: "A\n\nB" })).toEqual({
      ok: true,
      values: { front: "Line 1\nLine 2", back: "A\n\nB" },
    });
  });

  it.each(["front", "back"] as const)(
    "accepts a %s of exactly 200 characters",
    (field) => {
      const text = "a".repeat(200);
      const other = field === "front" ? "back" : "front";

      expect(validateCard({ [field]: text, [other]: "ok" })).toEqual({
        ok: true,
        values: { [field]: text, [other]: "ok" },
      });
    },
  );

  it.each(["front", "back"] as const)(
    "rejects a %s of 201 characters, with an error on that field only",
    (field) => {
      const other = field === "front" ? "back" : "front";
      const result = validateCard({ [field]: "a".repeat(201), [other]: "ok" });

      expect(result.ok).toBe(false);
      if (result.ok) return;
      expect(Object.keys(result.errors)).toEqual([field]);
      expect(result.errors[field]).toMatch(/200/);
    },
  );

  it("measures the length after trimming, not before", () => {
    const text = "a".repeat(200);

    expect(validateCard({ front: `  ${text}  `, back: `\n${text}\n` })).toEqual({
      ok: true,
      values: { front: text, back: text },
    });
  });

  it("reports a too-long field and a missing field separately", () => {
    const result = validateCard({ front: "a".repeat(201), back: " " });

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors.front).toMatch(/200/);
    expect(result.errors.back).toMatch(/required/i);
  });

  it.each([
    ["missing", undefined],
    ["null (absent form field)", null],
    ["a number", 42],
    ["an object (e.g. an uploaded file)", { name: "x.txt" }],
    ["an array", ["Hola"]],
  ])("rejects fields that are %s, without throwing", (_, value) => {
    const result = validateCard({ front: value, back: value });

    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors).sort()).toEqual(["back", "front"]);
  });

  it("counts a browser's CRLF line break as one character, and stores it as a newline", () => {
    // Browsers submit textarea line breaks as \r\n. 99 + 1 + 100 = 200 characters.
    const front = `${"a".repeat(99)}\r\n${"b".repeat(100)}`;

    expect(validateCard({ front, back: "x\r\ny" })).toEqual({
      ok: true,
      values: { front: `${"a".repeat(99)}\n${"b".repeat(100)}`, back: "x\ny" },
    });
  });
});
