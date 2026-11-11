import type { CharacterClass, FeatCategory } from '@dnd/domain';
import { withCuratedMechanics } from '../features/featureMechanics';
import { SRD521_FEATURE_OPTIONS } from './featureOptions';
import { type ParsedFeature, runInTraits, splitPrerequisite } from '../features/parsedFeature';
import { paragraphsOf } from '../structured/paragraphs';
import type { Heading, StructuredDocument } from '../structured/structuredDocument';
import { joinWrappedLines, toMarkdown } from '../text/markdown';
import { SRD521_FEATURE_MECHANICS } from './featureMechanics';

export const SRD521_CLASSES: readonly { key: CharacterClass; name: string }[] = [
  { key: 'barbarian', name: 'Barbar' },
  { key: 'bard', name: 'Barde' },
  { key: 'cleric', name: 'Kleriker' },
  { key: 'druid', name: 'Druide' },
  { key: 'fighter', name: 'Kämpfer' },
  { key: 'monk', name: 'Mönch' },
  { key: 'paladin', name: 'Paladin' },
  { key: 'ranger', name: 'Waldläufer' },
  { key: 'rogue', name: 'Schurke' },
  { key: 'sorcerer', name: 'Zauberer' },
  { key: 'warlock', name: 'Hexenmeister' },
  { key: 'wizard', name: 'Magier' },
];

/** Optionslisten einer Klasse, deren Einträge eigene Fähigkeiten sind */
const CLASS_OPTIONS: readonly { heading: string; origin: string; characterClass: CharacterClass }[] = [
  { heading: 'Schauerliche-Anrufung-Optionen', origin: 'Schauerliche Anrufung', characterClass: 'warlock' },
  { heading: 'Metamagie-Optionen', origin: 'Metamagie', characterClass: 'sorcerer' },
];

const FEAT_CATEGORIES: Readonly<Record<string, FeatCategory>> = {
  Herkunftstalente: 'origin',
  'Allgemeine Talente': 'general',
  'Kampfstil-Talente': 'fightingStyle',
  'Epische-Gabe-Talente': 'epicBoon',
};

/** Kopfwerte einer Spezies gehören in den Charakterbau, nicht in den Fähigkeiten-Katalog. */
export const SPECIES_HEADER_FIELDS = new Set(['Kreaturentyp', 'Größe', 'Bewegungsrate']);

const SECTION_LEVEL = 5;
const ENTRY_LEVEL = 6;
const LEVELED_TITLE = /^(\d{1,2})\. Stufe: (.+)$/;

const base = {
  characterClass: null,
  species: null,
  level: null,
  featCategory: null,
  prerequisite: null,
  choice: null,
  effects: [],
  uses: null,
} as const;

export function parseSrd521Features(document: StructuredDocument): ParsedFeature[] {
  return withCuratedMechanics(
    [
      ...SRD521_CLASSES.flatMap((spec) => classFeatures(document, spec)),
      ...CLASS_OPTIONS.flatMap((options) => classOptions(document, options)),
      ...speciesTraits(document),
      ...feats(document),
      ...SRD521_FEATURE_OPTIONS,
    ],
    SRD521_FEATURE_MECHANICS,
  );
}

function classFeatures(document: StructuredDocument, spec: { key: CharacterClass; name: string }): ParsedFeature[] {
  const section = document.heading(spec.name, { level: 3 });
  const subsections = document.headingsWithin(section, SECTION_LEVEL);
  const own = subsections.find((heading) => heading.title.startsWith('Klassenmerkmale'));
  const subclass = subsections.find((heading) => heading.title.includes('-Unterklasse: '));
  return [
    ...(own === undefined
      ? []
      : leveledFeatures(document, own, { kind: 'classFeature', origin: spec.name, characterClass: spec.key })),
    ...(subclass === undefined
      ? []
      : leveledFeatures(document, subclass, {
          kind: 'subclassFeature',
          origin: subclass.title.split(': ')[1] ?? subclass.title,
          characterClass: spec.key,
        })),
  ];
}

/** Merkmale heißen „3. Stufe: Raserei“ – Stufe und Name stehen in der Überschrift. */
function leveledFeatures(
  document: StructuredDocument,
  section: Heading,
  owner: Pick<ParsedFeature, 'kind' | 'origin' | 'characterClass'>,
): ParsedFeature[] {
  return document.headingsWithin(section, ENTRY_LEVEL).flatMap((heading): ParsedFeature[] => {
    const match = LEVELED_TITLE.exec(heading.title);
    if (match === null) {
      return [];
    }
    return [
      {
        ...base,
        ...owner,
        name: match[2] ?? '',
        level: Number(match[1]),
        description: toMarkdown(withoutProgressionTables(document.body(heading))),
      },
    ];
  });
}

/** Die Klassentabelle („Stufe | Übungsbonus | …“) steht im Layout oft mitten in einem Merkmal. */
function withoutProgressionTables(lines: readonly string[]): string[] {
  const isRow = (index: number) => (lines[index] ?? '').startsWith('|');
  const kept: string[] = [];
  let skipping = false;
  lines.forEach((line, index) => {
    if (isRow(index) && !isRow(index - 1)) {
      skipping = line.includes('Übungsbonus');
    }
    if (!(skipping && isRow(index))) {
      kept.push(line);
    }
  });
  return kept;
}

const PREREQUISITE_LEVEL = /(\d{1,2})\. \p{L}*stufe/iu;

function classOptions(
  document: StructuredDocument,
  options: { heading: string; origin: string; characterClass: CharacterClass },
): ParsedFeature[] {
  const section = document.heading(options.heading, { level: SECTION_LEVEL });
  return document.headingsWithin(section, ENTRY_LEVEL).map((heading) => {
    const { prerequisite, description } = splitPrerequisite(document.body(heading));
    const level = PREREQUISITE_LEVEL.exec(prerequisite ?? '')?.[1];
    return {
      ...base,
      name: heading.title,
      kind: 'classFeature',
      origin: options.origin,
      characterClass: options.characterClass,
      level: level === undefined ? null : Number(level),
      prerequisite,
      description,
    };
  });
}

function speciesTraits(document: StructuredDocument): ParsedFeature[] {
  const section = document.heading('Beschreibungen der Spezies', { level: SECTION_LEVEL });
  return document.headingsWithin(section, ENTRY_LEVEL).flatMap((species) =>
    runInTraits(document.body(species))
      .filter((trait) => !SPECIES_HEADER_FIELDS.has(trait.name))
      .map((trait): ParsedFeature => ({
        ...base,
        name: trait.name,
        kind: 'speciesTrait',
        origin: species.title,
        species: species.title,
        description: toMarkdown(trait.lines),
      })),
  );
}

function feats(document: StructuredDocument): ParsedFeature[] {
  const section = document.heading('Talente', { level: 2 });
  return document.headingsWithin(section, SECTION_LEVEL).flatMap((category) => {
    const featCategory = FEAT_CATEGORIES[category.title];
    if (featCategory === undefined) {
      return [];
    }
    return document.headingsWithin(category, ENTRY_LEVEL).map((heading): ParsedFeature => ({
      ...base,
      ...featBody(document.body(heading)),
      name: heading.title,
      kind: 'feat',
      origin: '',
      featCategory,
    }));
  });
}

/** Erste Zeile(n): „Allgemeines Talent (Voraussetzung: min. 4. Stufe, …)“ – danach folgt der Text. */
function featBody(lines: readonly string[]): { prerequisite: string | null; description: string } {
  const [firstParagraph = []] = paragraphsOf(lines);
  const closing =
    firstParagraph[0]?.includes('(') === true ? firstParagraph.findIndex((line) => line.includes(')')) : 0;
  const categoryLines = firstParagraph.slice(0, closing + 1);
  const prerequisite = /\(Voraussetzung: (.+)\)/.exec(joinWrappedLines(categoryLines))?.[1] ?? null;
  const start = lines.indexOf(categoryLines.at(-1) ?? '') + 1;
  return { prerequisite, description: toMarkdown(lines.slice(start)) };
}
