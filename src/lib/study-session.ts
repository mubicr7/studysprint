export type SessionCard = { id: string; front: string; back: string };

export type Session = {
  queue: SessionCard[];
  index: number;
  revealed: boolean;
  correct: number;
  missed: number;
};

export function startSession(cards: SessionCard[]): Session {
  return { queue: [...cards], index: 0, revealed: false, correct: 0, missed: 0 };
}

export function reveal(session: Session): Session {
  if (isFinished(session)) return session;
  return { ...session, revealed: true };
}

export function answer(session: Session, correct: boolean): Session {
  if (!session.revealed) return session;
  return {
    ...session,
    index: session.index + 1,
    revealed: false,
    correct: session.correct + (correct ? 1 : 0),
    missed: session.missed + (correct ? 0 : 1),
  };
}

export function isFinished(session: Session): boolean {
  return session.index >= session.queue.length;
}

export function currentCard(session: Session): SessionCard | null {
  return session.queue[session.index] ?? null;
}
