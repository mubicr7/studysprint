export type DeckField = "name";

export type DeckResult =
  | { ok: true; values: { name: string } }
  | { ok: false; errors: Partial<Record<DeckField, string>> };

const NAME_MAX = 100;

export function validateDeck(input: { name?: unknown }): DeckResult {
  const name = typeof input.name === "string" ? input.name.trim() : "";
  if (name === "") return { ok: false, errors: { name: "Name is required." } };
  if (name.length > NAME_MAX) {
    return {
      ok: false,
      errors: { name: `Name must be ${NAME_MAX} characters or fewer.` },
    };
  }
  return { ok: true, values: { name } };
}
