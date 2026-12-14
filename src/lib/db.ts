import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { nextBox } from "./leitner";

// Server-only data access. Never import this from a client component:
// it reads SUPABASE_SECRET_KEY, which must never reach the browser.

export type Deck = { id: string; name: string; created_at: string };
export type Card = {
  id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

let client: SupabaseClient | undefined;

function db(): SupabaseClient {
  if (!client) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SECRET_KEY;
    if (!url || !key) {
      throw new Error(
        "SUPABASE_URL and SUPABASE_SECRET_KEY must be set. See .env.example.",
      );
    }
    client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}

// Every deck query is filtered by the cookie's owner ID.
export async function listDecks(ownerId: string): Promise<Deck[]> {
  const { data, error } = await db()
    .from("decks")
    .select("id, name, created_at")
    .eq("owner_id", ownerId)
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load decks: ${error.message}`);
  return data;
}

export async function createDeck(ownerId: string, name: string): Promise<void> {
  const { error } = await db()
    .from("decks")
    .insert({ owner_id: ownerId, name });
  if (error) throw new Error(`Could not create deck: ${error.message}`);
}

// Returns null both when the deck doesn't exist and when it belongs to
// another owner, so callers can't tell the two apart (both are a 404).
export async function getDeck(
  ownerId: string,
  deckId: string,
): Promise<Deck | null> {
  const { data, error } = await db()
    .from("decks")
    .select("id, name, created_at")
    .eq("id", deckId)
    .eq("owner_id", ownerId)
    .maybeSingle();
  if (error) throw new Error(`Could not load deck: ${error.message}`);
  return data;
}

// Ownership is part of the DELETE itself, so another owner's deck is never
// touched. The deck's cards are removed by the schema's ON DELETE CASCADE.
// Returns whether a deck was actually deleted.
export async function deleteDeck(
  ownerId: string,
  deckId: string,
): Promise<boolean> {
  const { data, error } = await db()
    .from("decks")
    .delete()
    .eq("id", deckId)
    .eq("owner_id", ownerId)
    .select("id");
  if (error) throw new Error(`Could not delete deck: ${error.message}`);
  return data.length > 0;
}

// Cards inherit ownership through their deck. A deck that is missing or
// belongs to another owner gives an empty list, never someone else's cards.
export async function listCards(
  ownerId: string,
  deckId: string,
): Promise<Card[]> {
  const { data, error } = await db()
    .from("cards")
    .select("id, front, back, box, created_at, decks!inner(owner_id)")
    .eq("deck_id", deckId)
    .eq("decks.owner_id", ownerId)
    .order("created_at", { ascending: true });
  if (error) throw new Error(`Could not load cards: ${error.message}`);
  return data.map(({ id, front, back, box, created_at }) => ({
    id,
    front,
    back,
    box,
    created_at,
  }));
}

// Checks the deck is the owner's before inserting. The new card gets box 1
// from the schema default; the box is never supplied here.
// Returns whether a card was created (false: deck missing or not the owner's).
export async function createCard(
  ownerId: string,
  deckId: string,
  front: string,
  back: string,
): Promise<boolean> {
  if (!(await getDeck(ownerId, deckId))) return false;
  const { error } = await db()
    .from("cards")
    .insert({ deck_id: deckId, front, back });
  if (error) throw new Error(`Could not create card: ${error.message}`);
  return true;
}

// Deletes exactly one card, and only if it is in the given deck and that deck
// is the owner's. Returns whether a card was actually deleted.
export async function deleteCard(
  ownerId: string,
  deckId: string,
  cardId: string,
): Promise<boolean> {
  if (!(await getDeck(ownerId, deckId))) return false;
  const { data, error } = await db()
    .from("cards")
    .delete()
    .eq("id", cardId)
    .eq("deck_id", deckId)
    .select("id");
  if (error) throw new Error(`Could not delete card: ${error.message}`);
  return data.length > 0;
}

// Grades one card. The new box is computed here, from the box stored in the
// database; the caller only says right or wrong and never supplies a box.
// The card must be in a deck that belongs to the owner, checked in the same
// query that loads it, so another owner's card is never read or changed.
// Returns the card's deck ID, or null when the card is missing or not theirs.
export async function gradeCard(
  ownerId: string,
  cardId: string,
  correct: boolean,
): Promise<string | null> {
  const { data, error } = await db()
    .from("cards")
    .select("id, deck_id, box, decks!inner(owner_id)")
    .eq("id", cardId)
    .eq("decks.owner_id", ownerId)
    .maybeSingle();
  if (error) throw new Error(`Could not load card: ${error.message}`);
  if (!data) return null;

  // The update matches the box just read and must change a row. If the card
  // was deleted, or graded from another tab, in the meantime, the grade is
  // rejected instead of reporting a save that never happened.
  const { data: updated, error: updateError } = await db()
    .from("cards")
    .update({ box: nextBox(data.box, correct) })
    .eq("id", cardId)
    .eq("box", data.box)
    .select("id");
  if (updateError) {
    throw new Error(`Could not save card: ${updateError.message}`);
  }
  if (updated.length === 0) return null;
  return data.deck_id;
}
