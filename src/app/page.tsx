import Link from "next/link";
import { listDecks } from "@/lib/db";
import { getOwnerId } from "@/lib/owner";
import { CreateDeckForm } from "./create-deck-form";

export default async function Home() {
  // No cookie means no owner yet: show an empty list without querying the
  // database. The cookie is only created when the first deck is made.
  const ownerId = await getOwnerId();
  const decks = ownerId ? await listDecks(ownerId) : [];

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight text-indigo-600">
        StudySprint
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Flashcard decks with Leitner-box study mode.
      </p>

      <CreateDeckForm />

      <h2 className="mt-12 text-xl font-semibold">Your decks</h2>
      {decks.length === 0 ? (
        <p className="mt-3 text-slate-600">
          No decks yet. Create your first deck above.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-slate-200 rounded border border-slate-200 bg-white">
          {decks.map((deck) => (
            <li key={deck.id}>
              <Link
                href={`/decks/${deck.id}`}
                className="block px-4 py-3 break-words hover:bg-slate-50"
              >
                {deck.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
