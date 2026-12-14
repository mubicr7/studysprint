import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, listCards } from "@/lib/db";
import { studyOrder } from "@/lib/leitner";
import { getOwnerId } from "@/lib/owner";
import { isUuid } from "@/lib/uuid";
import { StudyView } from "./study-view";

export default async function StudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // A malformed id, no owner cookie, a missing deck and another owner's deck
  // all end the same way: a 404, before anything streams.
  if (!isUuid(id)) notFound();
  const ownerId = await getOwnerId();
  if (!ownerId) notFound();
  const deck = await getDeck(ownerId, id);
  if (!deck) notFound();

  // The queue is fetched and ordered once, here, when the session starts.
  // Only what the learner needs to see goes to the browser: no boxes, no dates.
  const queue = studyOrder(await listCards(ownerId, deck.id)).map(
    ({ id, front, back }) => ({ id, front, back }),
  );

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Link
        href={`/decks/${deck.id}`}
        className="text-sm text-indigo-600 hover:underline"
      >
        ← Back to deck
      </Link>

      <h1 className="mt-4 text-3xl font-bold tracking-tight break-words">
        {deck.name}
      </h1>

      {queue.length === 0 ? (
        <p className="mt-8 text-slate-600">
          This deck has no cards to study yet. Add some cards first.
        </p>
      ) : (
        <StudyView deckId={deck.id} cards={queue} />
      )}
    </main>
  );
}
