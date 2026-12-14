import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteDeckAction } from "@/app/actions";
import { getDeck } from "@/lib/db";
import { getOwnerId } from "@/lib/owner";
import { isUuid } from "@/lib/uuid";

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

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Link href="/" className="text-sm text-indigo-600 hover:underline">
        ← All decks
      </Link>

      <h1 className="mt-4 text-4xl font-bold tracking-tight break-words">
        {deck.name}
      </h1>

      <p className="mt-8 text-slate-600">
        No cards yet. Cards you add will show up here.
      </p>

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
