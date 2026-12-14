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

export type CardField = "front" | "back";

export type CardResult =
  | { ok: true; values: { front: string; back: string } }
  | { ok: false; errors: Partial<Record<CardField, string>> };

const CARD_TEXT_MAX = 200;

// Browsers submit textarea line breaks as \r\n. Store and count them as a
// single \n, so a line break costs one of the 200 characters, not two.
function cleanCardText(value: unknown): string {
  return typeof value === "string" ? value.replace(/\r\n?/g, "\n").trim() : "";
}

function cardFieldError(label: string, value: string): string | undefined {
  if (value === "") return `${label} is required.`;
  if (value.length > CARD_TEXT_MAX) {
    return `${label} must be ${CARD_TEXT_MAX} characters or fewer.`;
  }
}

export function validateCard(input: {
  front?: unknown;
  back?: unknown;
}): CardResult {
  const front = cleanCardText(input.front);
  const back = cleanCardText(input.back);

  const errors: Partial<Record<CardField, string>> = {};
  const frontError = cardFieldError("Front", front);
  const backError = cardFieldError("Back", back);
  if (frontError) errors.front = frontError;
  if (backError) errors.back = backError;
  if (frontError || backError) return { ok: false, errors };

  return { ok: true, values: { front, back } };
}
