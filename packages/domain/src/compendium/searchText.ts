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

/**
 * Jedes Suchwort muss irgendwo im Text vorkommen (Reihenfolge egal). Ohne Umlaut findet „bar“ auch „Bär“; wer den
 * Umlaut tippt, meint ihn aber: „Bär“ findet nur Bären, nicht „Barbar“ oder „Unsichtbarkeit“.
 */
export function matchesSearch(text: string, query: string): boolean {
  const literal = literalSearchText(text);
  const folded = normalizeSearchText(text);
  return searchTerms(query).every((term) => {
    const plain = normalizeSearchText(term);
    return plain === term ? folded.includes(plain) : literal.includes(term);
  });
}

const PLACEMENTS = 3;

/**
 * Wie gut ein Name zur Suche passt, kleiner ist besser: Namensanfang vor Wortanfang vor Wortmitte, und wörtliche
 * Treffer vor solchen, die nur ohne Umlautpunkte passen. Wer „Bär“ tippt, sucht den Braunbären, nicht den Barbaren.
 */
export function searchRank(text: string, query: string): number {
  const literal = placementOf(literalSearchText(text), literalSearchText(query));
  if (literal !== null) {
    return literal;
  }
  return PLACEMENTS + (placementOf(normalizeSearchText(text), normalizeSearchText(query)) ?? PLACEMENTS - 1);
}

function literalSearchText(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

/** 0 am Anfang, 1 an einem Wortanfang, 2 mitten im Wort, null gar nicht am Stück */
function placementOf(haystack: string, needle: string): number | null {
  const first = haystack.indexOf(needle);
  if (first === -1) {
    return null;
  }
  if (first === 0) {
    return 0;
  }
  return startsAnyWord(haystack, needle) ? 1 : 2;
}

function startsAnyWord(haystack: string, needle: string): boolean {
  for (let index = haystack.indexOf(needle); index !== -1; index = haystack.indexOf(needle, index + 1)) {
    if (!/\p{L}/u.test(haystack.charAt(index - 1))) {
      return true;
    }
  }
  return false;
}

function searchTerms(query: string): string[] {
  return literalSearchText(query)
    .split(' ')
    .filter((term) => term !== '');
}
