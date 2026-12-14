import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Server-only data access. Never import this from a client component:
// it reads SUPABASE_SECRET_KEY, which must never reach the browser.

export type Deck = { id: string; name: string; created_at: string };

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
