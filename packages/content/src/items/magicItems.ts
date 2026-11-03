import { contentId, type Edition, type Item, normalizeSearchText, slugify } from '@dnd/domain';
import { parseHeading, type Heading, type StructuredDocument } from '../structured/structuredDocument';
import { type TypedSection, typedSections } from '../structured/typedSections';
import { toMarkdown } from '../text/markdown';
import { rejoinParagraphs } from './equipmentDescriptions';
import { CURATED_ITEM_CHANGES, CURATED_MAGIC_CONTAINERS } from './itemMechanics';
import { type ItemTypeLine, parseItemTypeLine } from './itemTypeLine';

export interface MagicItemContext {
  readonly source: 'srd51' | 'srd521';
  readonly edition: Edition;
  /** Nichtmagische Waffen und Rüstungen derselben Fassung, etwa für „Drachenschuppenpanzer (Schuppenpanzer)“ */
  readonly mundane: readonly Item[];
}

/** Ab einer Kapitelüberschrift (### …) gehört der Text nicht mehr zum letzten Gegenstand der Liste. */
const CHAPTER_LEVEL = 3;
const VARIANT_SUFFIX = /,? \+1, \+2 oder \+3$/;

/** Magische Gegenstände A–Z: Überschriften mit einer Typzeile wie „Ring, selten (erfordert Einstimmung)“ */
export function parseMagicItems(document: StructuredDocument, section: Heading, context: MagicItemContext): Item[] {
  return typedSections(document, section, (line) => parseItemTypeLine(line) !== null).flatMap((entry) =>
    magicItemsOf(entry, context),
  );
}

function magicItemsOf(section: TypedSection, context: MagicItemContext): Item[] {
  const type = parseItemTypeLine(section.typeLine);
  if (type === null) {
    return [];
  }
  const item = baseMagicItem(section, type, context);
  if (type.bonusRarities.length === 0 || !VARIANT_SUFFIX.test(section.name)) {
    return [item];
  }
  // „Rüstung, +1, +2 oder +3“ wird zu drei Gegenständen – der Bonus bestimmt RK bzw. Angriff und Schaden.
  const stem = section.name.replace(VARIANT_SUFFIX, '');
  const separator = section.name.includes(', +1') ? ', ' : ' ';
  return type.bonusRarities.map(({ bonus, rarity }) => {
    const name = `${stem}${separator}+${bonus}`;
    return { ...item, ...identity(name, context), rarity, bonus };
  });
}

function baseMagicItem(section: TypedSection, type: ItemTypeLine, context: MagicItemContext): Item {
  const identityFields = identity(section.name, context);
  const description = toMarkdown(
    rejoinParagraphs([...(type.rest === '' ? [] : [type.rest, '']), ...withinList(section.lines)]),
  ).trim();
  return {
    ...identityFields,
    category: type.category,
    rarity: type.rarity,
    variant: type.variant,
    attunement: type.attunement,
    attunementRequirement: type.attunementRequirement,
    cost: null,
    bundle: 1,
    ...physicalFields(identityFields.slug, baseItemFor(type, context.mundane)),
    bonus: bonusIn(description, type),
    contents: [],
    charges: chargesIn(description),
    changes: CURATED_ITEM_CHANGES[identityFields.slug] ?? [],
    description,
  };
}

/** Gewicht und Werte kommen von der genannten Grundwaffe bzw. -rüstung, bei magischen Behältern aus der Kuration. */
function physicalFields(slug: string, base: Item | null): Pick<Item, 'weight' | 'weapon' | 'armor' | 'container'> {
  const magicContainer = CURATED_MAGIC_CONTAINERS[slug];
  if (magicContainer !== undefined) {
    return { weight: magicContainer.weight, weapon: null, armor: null, container: magicContainer.container };
  }
  return { weight: base?.weight ?? null, weapon: base?.weapon ?? null, armor: base?.armor ?? null, container: null };
}

function identity(name: string, context: MagicItemContext) {
  const slug = slugify(name);
  return { id: contentId(context.edition, slug), slug, source: context.source, edition: context.edition, name };
}

function withinList(lines: readonly string[]): readonly string[] {
  const chapter = lines.findIndex((line) => (parseHeading(line)?.level ?? Number.POSITIVE_INFINITY) <= CHAPTER_LEVEL);
  return chapter === -1 ? lines : lines.slice(0, chapter);
}

/** Nennt die Art genau eine Waffe oder Rüstung („Schuppenpanzer“, „Schild“), übernimmt der Gegenstand ihre Werte. */
function baseItemFor(type: ItemTypeLine, mundane: readonly Item[]): Item | null {
  if (type.variant === null || (type.category !== 'weapon' && type.category !== 'armor')) {
    return null;
  }
  const wanted = normalizeSearchText(type.variant);
  const matches = mundane.filter(
    (item) =>
      normalizeSearchText(item.name) === wanted &&
      (type.category === 'weapon' ? item.weapon !== null : item.armor !== null),
  );
  return matches.length === 1 ? (matches[0] ?? null) : null;
}

const BONUS = /(?:Bonus von )?\+(\d) auf (?:die RK|deine RK|Angriffs- und Schadenswürfe)/;

/** „Du erhältst einen Bonus von +1 auf die RK“ – nur bei Waffen und Rüstungen */
function bonusIn(description: string, type: ItemTypeLine): number | null {
  if (type.category !== 'weapon' && type.category !== 'armor') {
    return null;
  }
  const match = BONUS.exec(description)?.[1];
  return match === undefined ? null : Number(match);
}

const NUMBER_WORDS: Readonly<Record<string, number>> = {
  eine: 1,
  zwei: 2,
  drei: 3,
  vier: 4,
  fünf: 5,
  sechs: 6,
  sieben: 7,
  acht: 8,
  neun: 9,
  zehn: 10,
  elf: 11,
  zwölf: 12,
  zwanzig: 20,
  fünfzig: 50,
};

/** „Dieser Zauberstab hat sieben Ladungen.“ – zufällige Startwerte (1W6+4) zählen nicht. */
function chargesIn(description: string): number | null {
  const match = /(?:hat|verfügt über|besitzt) (\w+) Ladung(?:en)?\b/.exec(description)?.[1];
  if (match === undefined) {
    return null;
  }
  return /^\d+$/.test(match) ? Number(match) : (NUMBER_WORDS[match.toLowerCase()] ?? null);
}
