import {
  type ContentSource,
  contentId,
  type Edition,
  type Feature,
  featureSlug,
  NO_ENTRY_MECHANICS,
} from '@dnd/domain';
import { paragraphsOf, runInOf } from '../structured/paragraphs';
import { joinWrappedLines, toMarkdown } from '../text/markdown';

/** Ein Merkmal, wie es ein Parser liest – ohne Quelle, Regelversion und Kennung; Mechanik und Erhöhung kuratiert */
export type ParsedFeature = Omit<Feature, 'id' | 'slug' | 'source' | 'edition' | 'mechanics' | 'abilityIncrease'> &
  Partial<Pick<Feature, 'mechanics' | 'abilityIncrease'>>;

/**
 * Kennungen nach `featureSlug`. Kommt ein Merkmal auf mehreren Stufen vor (2024: „Verbesserter Brutaler Hieb“),
 * erhält es die Stufe dazu.
 */
export function toFeatures(parsed: readonly ParsedFeature[], source: ContentSource, edition: Edition): Feature[] {
  const seen = new Set<string>();
  return parsed.map((feature) => {
    const base = featureSlug(feature);
    const slug = seen.has(base) ? `${base}-stufe-${feature.level ?? 0}` : base;
    seen.add(base);
    return {
      id: contentId(edition, slug),
      slug,
      source,
      edition,
      mechanics: NO_ENTRY_MECHANICS,
      abilityIncrease: [],
      ...feature,
    };
  });
}

const PREREQUISITE = /^Voraussetzung:\s*/;

/** Eine Voraussetzung steht als erster Absatz („Voraussetzung: 15. Stufe, …“) vor dem Text. */
export function splitPrerequisite(lines: readonly string[]): { prerequisite: string | null; description: string } {
  const [first = [], ...rest] = paragraphsOf(lines);
  const text = joinWrappedLines(first);
  if (!PREREQUISITE.test(text)) {
    return { prerequisite: null, description: toMarkdown(lines) };
  }
  return { prerequisite: text.replace(PREREQUISITE, ''), description: toMarkdown(rest.flatMap((p) => [...p, ''])) };
}

const LEVEL_LIST = /((?:\d{1,2}\.(?:,| und| oder| sowie)? ?)+)Stufe/;

/** Erste Stufenangabe im ersten Absatz („Ab der 6. Stufe …“, „Auf der 4., 8. und 12. Stufe“ → 4) */
export function levelMentioned(lines: readonly string[]): number | null {
  const [first = []] = paragraphsOf(lines);
  const list = LEVEL_LIST.exec(joinWrappedLines(first))?.[1];
  return list === undefined ? null : Number(/\d+/.exec(list)?.[0]);
}

export interface RunInTrait {
  readonly name: string;
  readonly lines: readonly string[];
}

/**
 * Merkmale, die als fette Einleitung im Fließtext stehen („**Dunkelsicht:** …“); folgende Absätze ohne Einleitung
 * gehören dazu. Text vor der ersten Einleitung wird übersprungen.
 */
export function runInTraits(lines: readonly string[]): RunInTrait[] {
  const traits: { name: string; lines: string[] }[] = [];
  for (const paragraph of paragraphsOf(lines)) {
    const runIn = runInOf(paragraph[0] ?? '');
    if (runIn !== null) {
      traits.push({ name: runIn.label, lines: [runIn.rest, ...paragraph.slice(1)] });
    } else {
      traits.at(-1)?.lines.push('', ...paragraph);
    }
  }
  return traits;
}
