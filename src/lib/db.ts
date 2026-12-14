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
