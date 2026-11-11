import type { CharacterClass, FeatureChoice } from '@dnd/domain';
import { boldOptionsOf } from '../features/boldOptions';
import { withCuratedMechanics } from '../features/featureMechanics';
import { SRD51_FEATURE_OPTIONS } from './featureOptions';
import { levelMentioned, type ParsedFeature, runInTraits, splitPrerequisite } from '../features/parsedFeature';
import type { Heading, StructuredDocument } from '../structured/structuredDocument';
import { toMarkdown } from '../text/markdown';
import { classTableLevels } from './classTable';
import { SRD51_FEATURE_MECHANICS } from './featureMechanics';

export interface Srd51ClassSpec {
  readonly key: CharacterClass;
  readonly name: string;
  /** Das SRD 5.1 enthält pro Klasse genau eine Unterklasse. */
  readonly subclass: string;
}

export const SRD51_CLASSES: readonly Srd51ClassSpec[] = [
  { key: 'barbarian', name: 'Barbar', subclass: 'Pfad des Berserkers' },
  { key: 'bard', name: 'Barde', subclass: 'Schule des Wissens' },
  { key: 'cleric', name: 'Kleriker', subclass: 'Domäne des Lebens' },
  { key: 'druid', name: 'Druide', subclass: 'Zirkel des Landes' },
  { key: 'fighter', name: 'Kämpfer', subclass: 'Champion' },
  { key: 'monk', name: 'Mönch', subclass: 'Weg der Offenen Hand' },
  { key: 'paladin', name: 'Paladin', subclass: 'Schwur der Hingabe' },
  { key: 'ranger', name: 'Waldläufer', subclass: 'Jäger' },
  { key: 'rogue', name: 'Schurke', subclass: 'Dieb' },
  { key: 'sorcerer', name: 'Zauberer', subclass: 'Drakonische Blutlinie' },
  { key: 'warlock', name: 'Hexenmeister', subclass: 'Der Unhold' },
  { key: 'wizard', name: 'Magier', subclass: 'Schule der Hervorrufungsmagie' },
];

export const SRD51_SPECIES = [
  'Elf',
  'Halbling',
  'Mensch',
  'Zwerg',
  'Drachenblütige',
  'Gnom',
  'Halbelf',
  'Halbork',
  'Tiefling',
];

/** Einige Überschriften stehen im Plural; im Katalog heißt es wie im SRD 5.2.1 „Drachenblütiger“, „Hochelf“. */
const SINGULAR: Readonly<Record<string, string>> = {
  Drachenblütige: 'Drachenblütiger',
  Hochelfen: 'Hochelf',
  'Leichtfuß-Halblinge': 'Leichtfuß-Halbling',
};

export const singular = (title: string) => SINGULAR[title] ?? title;

/** Klassenmerkmale, deren Optionen eigene Fähigkeiten sind – wie im SRD 5.2.1 */
const OPTION_LISTS = new Set(['Metamagie', 'Segen des Pakts']);

/** Beschreibende Einträge eines Volkes, die als Werte in den Charakterbau gehören, nicht in den Fähigkeiten-Katalog */
export const DESCRIPTIVE_TRAITS = new Set([
  'Alter',
  'Attributswerterhöhung',
  'Bewegungsrate',
  'Gesinnung',
  'Größe',
  'Sprachen',
  'Zusätzliche Sprache',
]);

const CLASS_FEATURE_LEVEL = 4;
const SUB_FEATURE_LEVEL = 6;

export function parseSrd51Features(document: StructuredDocument): ParsedFeature[] {
  return withCuratedMechanics(
    [
      ...SRD51_CLASSES.flatMap((spec) => classFeatures(document, spec)),
      ...invocations(document),
      ...SRD51_SPECIES.flatMap((name) => speciesTraits(document, name)),
      ...feats(document),
      ...backgroundFeatures(document),
      ...SRD51_FEATURE_OPTIONS,
    ],
    SRD51_FEATURE_MECHANICS,
  );
}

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

function classFeatures(document: StructuredDocument, spec: Srd51ClassSpec): ParsedFeature[] {
  const section = document.heading(spec.name, { level: 2 });
  const tableLevels = classTableLevels(document.body(section));
  const subclass = document.heading(spec.subclass, { within: section, level: CLASS_FEATURE_LEVEL });
  const own = document
    .headingsWithin(section, CLASS_FEATURE_LEVEL)
    .filter((heading) => heading.line !== subclass.line)
    .flatMap((heading): ParsedFeature[] => {
      const lines = document.body(heading);
      const feature: ParsedFeature = {
        ...base,
        name: heading.title,
        kind: 'classFeature',
        origin: spec.name,
        characterClass: spec.key,
        level: tableLevels.get(heading.title) ?? levelMentioned(lines) ?? 1,
        description: toMarkdown(lines),
      };
      if (heading.title === FIGHTING_STYLE) {
        return fightingStyle(feature, spec);
      }
      return OPTION_LISTS.has(heading.title) ? withOptions(document, heading, feature) : [feature];
    });
  return [...own, ...subclassFeatures(document, subclass, spec)];
}

/** Die Optionen werden eigene Einträge; das Merkmal selbst behält seine Einleitung und nennt sie. */
function withOptions(document: StructuredDocument, heading: Heading, feature: ParsedFeature): ParsedFeature[] {
  const options = document.headingsWithin(heading, SUB_FEATURE_LEVEL);
  const intro = toMarkdown(document.body(heading, options[0]?.line));
  const list = options.map((option) => `- ${option.title}`).join('\n');
  return [
    { ...feature, description: `${intro}\n\n${list}` },
    ...options.map((option): ParsedFeature => ({
      ...feature,
      name: option.title,
      origin: feature.name,
      description: toMarkdown(document.body(option)),
    })),
  ];
}

const FIGHTING_STYLE = 'Kampfstil';

/**
 * Kämpfer, Paladin und Waldläufer wählen je aus ihrer Liste im Text. Die Stile selbst stehen einmal als Optionen da –
 * aus dem Text des Kämpfers, der alle hat.
 */
function fightingStyle(feature: ParsedFeature, spec: Srd51ClassSpec): ParsedFeature[] {
  const { intro, options } = boldOptionsOf(feature.description);
  const choice: FeatureChoice = {
    source: { kind: 'options', origin: FIGHTING_STYLE, names: options.map(({ name }) => name) },
    count: { kind: 'fixed', count: 1 },
    swappable: false,
  };
  if (spec.key !== 'fighter') {
    return [{ ...feature, choice }];
  }
  const list = options.map(({ name }) => `- ${name}`).join('\n');
  return [
    { ...feature, choice, description: `${intro}\n\n${list}` },
    ...options.map((option): ParsedFeature => ({
      ...feature,
      name: option.name,
      origin: FIGHTING_STYLE,
      description: option.description,
    })),
  ];
}

/** Merkmale ohne Stufenangabe (z. B. Schwurzauber) gelten ab der Stufe, auf der die Unterklasse gewählt wird. */
function subclassFeatures(document: StructuredDocument, subclass: Heading, spec: Srd51ClassSpec): ParsedFeature[] {
  const features = document.headingsWithin(subclass, SUB_FEATURE_LEVEL).map((heading): ParsedFeature => {
    const lines = document.body(heading);
    return {
      ...base,
      name: heading.title,
      kind: 'subclassFeature',
      origin: spec.subclass,
      characterClass: spec.key,
      level: levelMentioned(lines),
      description: toMarkdown(lines),
    };
  });
  const entryLevel = Math.min(...features.flatMap((feature) => (feature.level === null ? [] : [feature.level])));
  return features.map((feature) => ({ ...feature, level: feature.level ?? entryLevel }));
}

function invocations(document: StructuredDocument): ParsedFeature[] {
  const section = document.heading('Schauerliche Anrufungen', { level: 3 });
  return document.headingsWithin(section, SUB_FEATURE_LEVEL).map((heading) => {
    const { prerequisite, description } = splitPrerequisite(document.body(heading));
    return {
      ...base,
      name: heading.title,
      kind: 'classFeature',
      origin: 'Schauerliche Anrufung',
      characterClass: 'warlock',
      level: prerequisite === null ? null : levelMentioned([prerequisite]),
      prerequisite,
      description,
    };
  });
}

/** Unterarten (z. B. Hochelfen) sind Überschriften im Abschnitt des Volkes; ihre Merkmale stehen darunter. */
function speciesTraits(document: StructuredDocument, name: string): ParsedFeature[] {
  const section = document.heading(name, { level: 3 });
  const subraces = document.headingsWithin(section, SUB_FEATURE_LEVEL);
  const groups = [
    { origin: singular(name), lines: document.body(section, subraces[0]?.line) },
    ...subraces.map((heading) => ({ origin: singular(heading.title), lines: document.body(heading) })),
  ];
  return groups.flatMap(({ origin, lines }) =>
    runInTraits(lines)
      .filter((trait) => !DESCRIPTIVE_TRAITS.has(trait.name))
      .map((trait): ParsedFeature => ({
        ...base,
        name: trait.name,
        kind: 'speciesTrait',
        origin,
        species: singular(name),
        description: toMarkdown(trait.lines),
      })),
  );
}

function feats(document: StructuredDocument): ParsedFeature[] {
  const section = document.heading('Talente', { level: 2 });
  return document.headingsWithin(section, CLASS_FEATURE_LEVEL).map((heading) => ({
    ...base,
    ...splitPrerequisite(document.body(heading)),
    name: heading.title,
    kind: 'feat',
    origin: '',
    featCategory: 'general',
  }));
}

const BACKGROUND_FEATURE = /^Merkmal: (.+)$/;

function backgroundFeatures(document: StructuredDocument): ParsedFeature[] {
  const section = document.heading('Hintergründe', { level: 3 });
  return document.headingsWithin(section, CLASS_FEATURE_LEVEL).flatMap((background) =>
    document.headingsWithin(background, SUB_FEATURE_LEVEL).flatMap((heading): ParsedFeature[] => {
      const name = BACKGROUND_FEATURE.exec(heading.title)?.[1];
      return name === undefined
        ? []
        : [
            {
              ...base,
              name,
              kind: 'backgroundFeature',
              origin: background.title,
              description: toMarkdown(document.body(heading)),
            },
          ];
    }),
  );
}
