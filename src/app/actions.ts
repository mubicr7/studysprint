"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import { createDeck, deleteDeck } from "@/lib/db";
import { getOrCreateOwnerId, getOwnerId } from "@/lib/owner";
import { isUuid } from "@/lib/uuid";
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

// Deletes a deck (its cards go with it) and returns to the home page. A
// malformed id, a visitor with no owner cookie, a missing deck and another
// owner's deck are all rejected the same way, with a 404, and delete nothing.
export async function deleteDeckAction(deckId: string): Promise<void> {
  if (!isUuid(deckId)) notFound();
  // Read-only on purpose: a delete request must never mint an owner cookie.
  const ownerId = await getOwnerId();
  if (!ownerId) notFound();

  const deleted = await deleteDeck(ownerId, deckId);
  if (!deleted) notFound();

  revalidatePath("/");
  redirect("/");
}
