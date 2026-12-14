"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { gradeCardAction } from "@/app/actions";
import {
  answer,
  currentCard,
  reveal,
  startSession,
  type SessionCard,
} from "@/lib/study-session";

const buttonClass = "rounded px-4 py-2 font-medium disabled:opacity-50";

export function StudyView({
  deckId,
  cards,
}: {
  deckId: string;
  cards: SessionCard[];
}) {
  // The session copies the queue once, on first render, so later changes to
  // `cards` (a refresh, a card added in another tab) can't alter this session.
  const [session, setSession] = useState(() => startSession(cards));
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const card = currentCard(session);

  if (!card) {
    return (
      <section className="mt-8">
        <h2 className="text-xl font-semibold">Session complete</h2>
        <p className="mt-2 text-2xl">
          {session.correct} correct / {session.missed} missed
        </p>
        <Link
          href={`/decks/${deckId}`}
          className="mt-6 inline-block text-indigo-600 hover:underline"
        >
          ← Back to deck
        </Link>
      </section>
    );
  }

  // Saves the grade first and only then moves on, so every card the learner
  // has moved past is already stored, even if they close the tab right after.
  // If the save is rejected or fails, the session stays on this card.
  function grade(correct: boolean) {
    if (pending || !card) return;
    const cardId = card.id;
    setError(null);
    startTransition(async () => {
      try {
        await gradeCardAction(cardId, correct);
        setSession((current) => answer(current, correct));
      } catch {
        // A rejected grade (say, the card was deleted in another tab) looks
        // the same as a network failure here, so point at the way out too.
        setError(
          "Couldn't save that answer. Try again, or use “Back to deck” if it keeps failing.",
        );
      }
    });
  }

  return (
    <section className="mt-8">
      <p className="text-sm text-slate-500">
        Card {session.index + 1} of {session.queue.length}
      </p>

      {/* Plain text only: React escapes HTML, and pre-wrap keeps newlines. */}
      <p className="mt-3 rounded border border-slate-200 bg-white p-6 text-xl break-words whitespace-pre-wrap">
        {card.front}
      </p>

      {session.revealed ? (
        <>
          <p className="mt-3 rounded border border-indigo-200 bg-indigo-50 p-6 text-xl break-words whitespace-pre-wrap">
            {card.back}
          </p>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              disabled={pending}
              onClick={() => grade(true)}
              className={`${buttonClass} bg-green-600 text-white hover:bg-green-700`}
            >
              I knew it
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={() => grade(false)}
              className={`${buttonClass} border border-red-300 text-red-700 hover:bg-red-50`}
            >
              I missed it
            </button>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={() => setSession(reveal)}
          className={`${buttonClass} mt-6 bg-indigo-600 text-white hover:bg-indigo-700`}
        >
          Show answer
        </button>
      )}

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {error}
        </p>
      )}
    </section>
  );
}
