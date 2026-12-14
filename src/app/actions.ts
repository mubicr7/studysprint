"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/db";
import { getOrCreateOwnerId } from "@/lib/owner";
import { validateDeck, type DeckField } from "@/lib/validation";

export type CreateDeckState = {
  name: string; // the text to show in the form: kept on error, cleared on success
  errors: Partial<Record<DeckField, string>>;
};

export async function createDeckAction(
  _previous: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  // Validate on the server first, so a rejected request creates no cookie
  // and no deck, even when it skips the form entirely.
  const raw = formData.get("name");
  const result = validateDeck({ name: raw });
  if (!result.ok) {
    return { name: typeof raw === "string" ? raw : "", errors: result.errors };
  }

  const ownerId = await getOrCreateOwnerId();
  await createDeck(ownerId, result.values.name);
  revalidatePath("/");
  return { name: "", errors: {} };
}
