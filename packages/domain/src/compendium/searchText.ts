/** Vereinheitlicht Text für die Suche: Kleinschreibung, ohne Akzente/Umlautpunkte, ß → ss. */
export function normalizeSearchText(text: string): string {
  return text
    .toLowerCase()
    .replaceAll('ß', 'ss')
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Jedes Suchwort muss irgendwo im Text vorkommen (Reihenfolge egal). */
export function matchesSearch(text: string, query: string): boolean {
  const haystack = normalizeSearchText(text);
  return searchTerms(query).every((term) => haystack.includes(term));
}

function searchTerms(query: string): string[] {
  return normalizeSearchText(query)
    .split(' ')
    .filter((term) => term !== '');
}
