import { normalizeSearchText, type WeaponProperty } from '@dnd/domain';
import { paragraphsOf, runInOf } from '../structured/paragraphs';
import { type CuratedText, NO_CURATED_TEXT, withCuratedText } from '../structured/curatedTables';
import type { Heading, StructuredDocument } from '../structured/structuredDocument';
import { joinWrappedLines, toMarkdown } from '../text/markdown';

/** Kosten hinter dem Namen („Entdeckerausrüstung (10 GM)“, „Arkaner Fokus (Preis variiert)“) gehören nicht dazu. */
const COST_SUFFIX = /\s*\((?:[\d.]+ (?:KM|SM|EM|GM|PM)|Preis variiert|Zaubertrick:[^)]*)\)$/;

/** Wie die Waffeneigenschaften im Text heißen; 2024 erklärt „Nahkampfreichweite“ die Eigenschaft Weitreichend. */
const PROPERTY_SECTIONS: Readonly<Record<string, WeaponProperty>> = {
  besonders: 'special',
  finesse: 'finesse',
  geschosse: 'ammunition',
  laden: 'loading',
  leicht: 'light',
  schwer: 'heavy',
  vielseitig: 'versatile',
  weitreichend: 'reach',
  nahkampfreichweite: 'reach',
  wurfwaffe: 'thrown',
  zweihandig: 'twoHanded',
};

/** Die Erklärungen der Waffeneigenschaften aus einer Sammlung von Beschreibungen (nach `descriptionKey`) */
export function weaponPropertyTexts(
  descriptions: ReadonlyMap<string, string>,
): Readonly<Partial<Record<WeaponProperty, string>>> {
  return Object.fromEntries(
    [...descriptions].flatMap(([key, text]) => {
      const property = PROPERTY_SECTIONS[key];
      return property === undefined ? [] : [[property, text]];
    }),
  );
}

export function descriptionKey(name: string): string {
  return normalizeSearchText(name.replace(COST_SUFFIX, ''));
}

/**
 * 2014: Beschreibungen mit fetter Einleitung („**Fackel:** Eine Fackel brennt …“). Ein Absatz, der klein beginnt,
 * setzt den vorigen fort (Spaltenumbruch im PDF); Tabellen und Bildunterschriften beenden eine Beschreibung.
 */
export function runInDescriptions(lines: readonly string[]): Map<string, string> {
  const descriptions = new Map<string, string[]>();
  let current: string[] | null = null;
  for (const paragraph of paragraphsOf(lines)) {
    const runIn = runInOf(paragraph[0] ?? '');
    if (runIn !== null) {
      current = [joinWrappedLines([runIn.rest, ...paragraph.slice(1)].map((line) => line.trim()))];
      descriptions.set(descriptionKey(runIn.label), current);
    } else if (current !== null && isProse(paragraph)) {
      appendParagraph(current, joinWrappedLines(paragraph.map((line) => line.trim())));
    } else {
      current = null;
    }
  }
  return new Map([...descriptions].map(([key, paragraphs]) => [key, paragraphs.join('\n\n')]));
}

/** 2024: jeder Gegenstand unter einer eigenen Überschrift „Name (Kosten)“; kuratierter Text nach `descriptionKey` */
export function headingDescriptions(
  document: StructuredDocument,
  sections: readonly Heading[],
  curated: CuratedText = NO_CURATED_TEXT,
): Map<string, string> {
  return new Map(
    sections.flatMap((section) =>
      document.headingsWithin(section, 6).map((heading) => {
        const key = descriptionKey(heading.title);
        const lines = withCuratedText(key, document.body(heading, nextHeadingLine(document, heading)), curated);
        return [key, toMarkdown(rejoinParagraphs(lines))];
      }),
    ),
  );
}

/** Absätze, die klein beginnen, setzen den vorigen fort – der Extraktor trennt sie an Spaltenumbrüchen. */
export function rejoinParagraphs(lines: readonly string[]): string[] {
  return paragraphsOf(lines)
    .reduce<string[][]>((paragraphs, paragraph) => {
      const previous = paragraphs.at(-1);
      if (previous !== undefined && !isTableOrHeading(previous) && /^\p{Ll}/u.test(paragraph[0]?.trim() ?? '')) {
        previous.push(...paragraph);
      } else {
        paragraphs.push([...paragraph]);
      }
      return paragraphs;
    }, [])
    .flatMap((paragraph) => [...paragraph, '']);
}

function nextHeadingLine(document: StructuredDocument, heading: Heading): number {
  return document.headings.find((next) => next.line > heading.line)?.line ?? document.lines.length;
}

function isTableOrHeading(paragraph: readonly string[]): boolean {
  return /^(\||#)/.test(paragraph[0]?.trim() ?? '');
}

function isProse(paragraph: readonly string[]): boolean {
  const first = paragraph[0]?.trim() ?? '';
  return first !== '' && !/^(\||#|\*)/.test(first);
}

/** Ohne Satzende geht der Text im nächsten Absatz weiter (Spaltenumbruch), auch wenn der mit einem Nomen beginnt. */
function appendParagraph(paragraphs: string[], text: string): void {
  const last = paragraphs.length - 1;
  const previous = paragraphs[last] ?? '';
  if (last >= 0 && (/^\p{Ll}/u.test(text) || !/[.!?:)“]$/.test(previous))) {
    paragraphs[last] = joinWrappedLines([paragraphs[last] ?? '', text]);
  } else {
    paragraphs.push(text);
  }
}
