import { normalizeSearchText } from '../compendium/searchText';
import { plainExcerpt } from './wikilinks';

const TASK_MARK = /^[ \t]*[-*+][ \t]+\[[ xX]\][ \t]+/gm;
const SECRET_MARK = /\[!\s*sl\s*\]/gi;
const LEAD_IN = 30;

/** Ein Ausschnitt rund um das erste gefundene Suchwort; ohne Fund der Anfang des Textes. */
export function matchExcerpt(markdown: string, query: string, maxLength: number): string {
  const plain = plainExcerpt(markdown.replaceAll(TASK_MARK, '').replaceAll(SECRET_MARK, ''), Number.MAX_SAFE_INTEGER);
  const start = Math.max(0, firstMatch(plain, query) - LEAD_IN);
  if (start === 0) {
    return plainExcerpt(plain, maxLength);
  }
  const fromWordStart = plain.slice(start).replace(/^\S*\s+/, '');
  return `… ${plainExcerpt(fromWordStart, maxLength)}`;
}

/** Sucht im vereinheitlichten Text; „ß“ verschiebt die Stelle minimal, für einen Ausschnitt ist das egal. */
function firstMatch(plain: string, query: string): number {
  const haystack = normalizeSearchText(plain);
  const positions = normalizeSearchText(query)
    .split(' ')
    .map((term) => haystack.indexOf(term))
    .filter((position) => position >= 0);
  return positions.length === 0 ? 0 : Math.min(...positions);
}
