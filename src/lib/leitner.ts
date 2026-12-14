export type Box = 1 | 2 | 3 | 4 | 5;

export function nextBox(box: Box, correct: boolean): Box {
  if (!correct) return 1;
  return Math.min(box + 1, 5) as Box;
}

export function studyOrder<T extends { box: number; created_at: string }>(
  cards: T[],
): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box || Date.parse(a.created_at) - Date.parse(b.created_at),
  );
}
