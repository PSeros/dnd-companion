/** Kleinster Rang zuerst, bei Gleichstand entscheidet `tieBreak`. Ränge sind teuer, deshalb je Eintrag nur einmal. */
export function sortByRank<T>(
  entries: readonly T[],
  rankOf: (entry: T) => number,
  tieBreak: (a: T, b: T) => number,
): readonly T[] {
  return entries
    .map((entry) => ({ entry, rank: rankOf(entry) }))
    .sort((a, b) => a.rank - b.rank || tieBreak(a.entry, b.entry))
    .map(({ entry }) => entry);
}
