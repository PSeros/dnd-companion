import { matchesSearch, normalizeSearchText } from '@dnd/domain';
import { describe, expect, it } from 'vitest';
import {
  SRD51_FEATURES,
  SRD51_ITEMS,
  SRD51_MONSTERS,
  SRD51_SPELLS,
  SRD521_FEATURES,
  SRD521_ITEMS,
  SRD521_MONSTERS,
  SRD521_SPELLS,
} from './index';

const DESCRIBED = [...SRD51_SPELLS, ...SRD521_SPELLS, ...SRD51_FEATURES, ...SRD521_FEATURES];
const NAMED = [...SRD51_ITEMS, ...SRD521_ITEMS, ...SRD51_MONSTERS, ...SRD521_MONSTERS];
const TEXTS = [...DESCRIBED.flatMap((entry) => [entry.name, entry.description]), ...NAMED.map((entry) => entry.name)];

/** Der langsame, einfache Vergleich: Der ganze Text wird je Fassung vollständig vereinheitlicht. */
function matchesPlainly(text: string, query: string): boolean {
  const literal = text.toLowerCase().replace(/\s+/g, ' ').trim();
  const folded = normalizeSearchText(text);
  const terms = query.toLowerCase().trim().split(/\s+/);
  return terms.every((term) => (normalizeSearchText(term) === term ? folded.includes(term) : literal.includes(term)));
}

describe('Suche über alle SRD-Texte', () => {
  it.each(['bar', 'bär', 'strasse', 'ß', 'ä', 'zauber wirken', 'höhle gross', 'e', '1w6', '–', '½', 'st. rufus'])(
    'findet mit „%s“ dieselben Texte wie der vollständige Vergleich',
    (query) => {
      const expected = TEXTS.filter((text) => matchesPlainly(text, query));

      const found = TEXTS.filter((text) => matchesSearch(text, query));

      expect(found).toEqual(expected);
    },
  );
});
