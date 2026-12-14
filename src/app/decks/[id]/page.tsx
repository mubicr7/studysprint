import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteCardAction, deleteDeckAction } from "@/app/actions";
import { getDeck, listCards } from "@/lib/db";
import { getOwnerId } from "@/lib/owner";
import { isUuid } from "@/lib/uuid";
import { AddCardForm } from "./add-card-form";

export default async function DeckPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // A malformed id, no owner cookie, a missing deck and another owner's deck
  // all end the same way: a 404. The checks run before anything streams, so
  // the response status really is 404.
  if (!isUuid(id)) notFound();
  const ownerId = await getOwnerId();
  if (!ownerId) notFound();
  const deck = await getDeck(ownerId, id);
  if (!deck) notFound();
  const cards = await listCards(ownerId, deck.id);

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Link href="/" className="text-sm text-indigo-600 hover:underline">
        ← All decks
      </Link>

      <h1 className="mt-4 text-4xl font-bold tracking-tight break-words">
        {deck.name}
      </h1>

      {/* No cards, no Study button: the empty state below stands in for it. */}
      {cards.length > 0 && (
        <Link
          href={`/decks/${deck.id}/study`}
          className="mt-6 inline-block rounded bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
        >
          Study
        </Link>
      )}

      <AddCardForm deckId={deck.id} />

      {cards.length === 0 ? (
        <p className="mt-8 text-slate-600">
          No cards yet. Cards you add will show up here.
        </p>
      ) : (
        <ul className="mt-8 space-y-3">
          {cards.map((card) => (
            <li
              key={card.id}
              className="flex items-start gap-4 rounded border border-slate-200 bg-white p-4"
            >
              {/* Plain text only: React escapes HTML, and pre-wrap keeps newlines. */}
              <div className="min-w-0 flex-1">
                <p className="font-medium break-words whitespace-pre-wrap">
                  {card.front}
                </p>
                <p className="mt-2 break-words whitespace-pre-wrap text-slate-600">
                  {card.back}
                </p>
                <p className="mt-2 text-xs text-slate-500">Box {card.box}</p>
              </div>
              <form action={deleteCardAction.bind(null, deck.id, card.id)}>
                <button
                  type="submit"
                  className="rounded border border-red-300 px-3 py-1 text-sm font-medium text-red-700 hover:bg-red-50"
                >
                  Delete
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}

      <form action={deleteDeckAction.bind(null, deck.id)} className="mt-12">
        <button
          type="submit"
          className="rounded border border-red-300 px-4 py-2 font-medium text-red-700 hover:bg-red-50"
        >
          Delete deck
        </button>
      </form>
    </main>
  );
}
