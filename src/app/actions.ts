"use server";

import { revalidatePath } from "next/cache";
import { notFound, redirect } from "next/navigation";
import {
  createCard,
  createDeck,
  deleteCard,
  deleteDeck,
  gradeCard,
} from "@/lib/db";
import { getOrCreateOwnerId, getOwnerId } from "@/lib/owner";
import { isUuid } from "@/lib/uuid";
import {
  validateCard,
  validateDeck,
  type CardField,
  type DeckField,
} from "@/lib/validation";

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

export type AddCardState = {
  front: string; // text to show in the form: kept on error, cleared on success
  back: string;
  errors: Partial<Record<CardField, string>>;
};

// Adds a card to one of the visitor's decks. Never mints an owner cookie: a
// visitor with no cookie owns no deck, so there is nothing to add to.
export async function addCardAction(
  deckId: string,
  _previous: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  if (!isUuid(deckId)) notFound();
  const ownerId = await getOwnerId();
  if (!ownerId) notFound();

  // Validated here on the server, so a request that skips the form with bad
  // data is rejected and creates nothing.
  const front = formData.get("front");
  const back = formData.get("back");
  const result = validateCard({ front, back });
  if (!result.ok) {
    return {
      front: typeof front === "string" ? front : "",
      back: typeof back === "string" ? back : "",
      errors: result.errors,
    };
  }

  const created = await createCard(
    ownerId,
    deckId,
    result.values.front,
    result.values.back,
  );
  if (!created) notFound();

  revalidatePath(`/decks/${deckId}`);
  return { front: "", back: "", errors: {} };
}

// Deletes one card. A malformed id, no owner cookie, a missing card and a
// card in another owner's deck are all rejected with a 404 and delete nothing.
export async function deleteCardAction(
  deckId: string,
  cardId: string,
): Promise<void> {
  if (!isUuid(deckId) || !isUuid(cardId)) notFound();
  const ownerId = await getOwnerId();
  if (!ownerId) notFound();

  const deleted = await deleteCard(ownerId, deckId, cardId);
  if (!deleted) notFound();

  revalidatePath(`/decks/${deckId}`);
}

// Grades one card during a study session. The request carries only the card
// ID and right/wrong: the server loads the stored box, applies the Leitner
// transition and saves it, so a tampered request can't pick a box. A
// malformed ID, no owner cookie, a missing card and another owner's card are
// all rejected with a 404 and change nothing. Never mints an owner cookie.
export async function gradeCardAction(
  cardId: string,
  correct: boolean,
): Promise<void> {
  // Server Actions are public endpoints: check the types at runtime too.
  if (!isUuid(cardId) || typeof correct !== "boolean") notFound();
  const ownerId = await getOwnerId();
  if (!ownerId) notFound();

  const deckId = await gradeCard(ownerId, cardId, correct);
  if (!deckId) notFound();

  // So the deck page shows the new boxes when the learner goes back to it.
  revalidatePath(`/decks/${deckId}`);
}
