import {
  contentId,
  type Edition,
  type Item,
  type ItemCharges,
  type ItemRecharge,
  NO_ITEM_MECHANICS,
  normalizeSearchText,
  type RolledAmount,
  slugify,
} from '@dnd/domain';
import { parseHeading, type Heading, type StructuredDocument } from '../structured/structuredDocument';
import { type TypedSection, typedSections } from '../structured/typedSections';
import { toMarkdown } from '../text/markdown';
import { rejoinParagraphs } from './equipmentDescriptions';
import { CURATED_MAGIC_CONTAINERS, type CuratedItem, type CuratedItems } from './itemMechanics';
import { type ItemTypeLine, parseItemTypeLine } from './itemTypeLine';

export interface MagicItemContext {
  readonly source: 'srd51' | 'srd521';
  readonly edition: Edition;
  /** Nichtmagische Waffen und Rüstungen derselben Fassung, etwa für „Drachenschuppenpanzer (Schuppenpanzer)“ */
  readonly mundane: readonly Item[];
  /** Mechanik und Korrekturen nach Kennung */
  readonly curated: CuratedItems;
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
  const base = baseItemFor(type, { description, mundane: context.mundane });
  const curated: CuratedItem = context.curated[identityFields.slug] ?? {};
  return {
    ...identityFields,
    category: type.category,
    rarity: type.rarity,
    variant: type.variant,
    attunement: curated.attunement ?? type.attunement,
    attunementRequirement: type.attunementRequirement,
    cost: null,
    bundle: 1,
    ...physicalFields(identityFields.slug, base),
    bonus: curated.bonus === undefined ? bonusIn(description, { category: type.category, base }) : curated.bonus,
    contents: [],
    charges: curated.charges === undefined ? chargesIn(description) : curated.charges,
    mechanics: curated.mechanics ?? NO_ITEM_MECHANICS,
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

/** Zusammengesetzt, damit zerlegte Umlaute aus dem Extraktor die Kennung nicht verändern (Zauberflügel) */
function identity(extracted: string, context: MagicItemContext) {
  const name = extracted.normalize('NFC');
  const slug = slugify(name);
  return { id: contentId(context.edition, slug), slug, source: context.source, edition: context.edition, name };
}

function withinList(lines: readonly string[]): readonly string[] {
  const chapter = lines.findIndex((line) => (parseHeading(line)?.level ?? Number.POSITIVE_INFINITY) <= CHAPTER_LEVEL);
  return chapter === -1 ? lines : lines.slice(0, chapter);
}

/** Wo die Art die Grundrüstung anders nennt als die Ausrüstungstabelle */
const BASE_ALIASES: ReadonlyMap<string, string> = new Map([
  [normalizeSearchText('beschlagenes Leder'), 'Beschlagene Lederrüstung'],
  // 2024: Gemeint ist die Ritterrüstung; Plattenpanzer ist mittelschwer.
  [normalizeSearchText('Plattenpanzer oder Ritterrüstung'), 'Ritterrüstung'],
]);

const QUARTERSTAFF = 'Kampfstab';
const SERVES_AS_QUARTERSTAFF = /als magischer Kampfstab (?:geführt|verwendet) werden/;

/**
 * Nennt die Art genau eine Waffe oder Rüstung („Schuppenpanzer“, „Schild“), übernimmt der Gegenstand ihre Werte. Ein
 * Stab, der als Kampfstab taugt, bekommt dessen Werte.
 */
function baseItemFor(
  type: ItemTypeLine,
  context: { readonly description: string; readonly mundane: readonly Item[] },
): Item | null {
  if (type.category === 'staff' && SERVES_AS_QUARTERSTAFF.test(context.description)) {
    return context.mundane.find((item) => item.name === QUARTERSTAFF && item.weapon !== null) ?? null;
  }
  if (type.variant === null || (type.category !== 'weapon' && type.category !== 'armor')) {
    return null;
  }
  const variant = normalizeSearchText(type.variant);
  const wanted = normalizeSearchText(BASE_ALIASES.get(variant) ?? variant);
  const matches = context.mundane.filter(
    (item) =>
      normalizeSearchText(item.name) === wanted &&
      (type.category === 'weapon' ? item.weapon !== null : item.armor !== null),
  );
  return matches.length === 1 ? (matches[0] ?? null) : null;
}

const BONUS = /(?:Bonus von )?\+(\d) auf (?:die|deine) (?:RK|Rüstungsklasse)|\+(\d) auf Angriffs- und Schadenswürfe/;

/** „Du erhältst einen Bonus von +1 auf die RK“ – nur bei Waffen, Rüstungen und Stäben, die als Waffe taugen */
function bonusIn(
  description: string,
  item: { readonly category: ItemTypeLine['category']; readonly base: Item | null },
): number | null {
  if (item.category !== 'weapon' && item.category !== 'armor' && item.base === null) {
    return null;
  }
  const match = BONUS.exec(description);
  const bonus = match?.[1] ?? match?.[2];
  return bonus === undefined ? null : Number(bonus);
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

/** Eine Anzahl im Text: Würfel (1W6+4), Ziffern oder ein Zahlwort */
const COUNT = String.raw`(\d+W\d+(?:[+\-−]\d+)?|\d+|\p{L}+)`;
const DICE = /^(\d+)W(\d+)(?:([+\-−])(\d+))?$/;

/** „Dieser Zauberstab hat sieben Ladungen“, „eine seiner zehn Ladungen“, „Die Glocke kann zehnmal verwendet werden“ */
const CHARGE_COUNTS: readonly RegExp[] = [
  new RegExp(
    String.raw`(?:hat|haben|verfügt über|besitzt|beginnt mit)(?: (?:der|die|das) \p{L}+)?(?: zunächst)? ${COUNT} Ladung`,
    'gu',
  ),
  new RegExp(String.raw`eine (?:seiner|ihrer) ${COUNT} Ladungen`, 'gu'),
  /kann (\p{L}+?) ?mal verwendet werden/giu,
];
const RECHARGE = new RegExp(
  String.raw`(?:erhält|erhalten) täglich im Morgengrauen (?:(alle) verbrauchten Ladungen|${COUNT} verbrauchte Ladung(?:en)?) zurück`,
  'u',
);

type Count = number | RolledAmount;

/** Gewürfelte Ladungen sind der Startbestand; die Höchstzahl ist der höchste Wurf. */
function chargesIn(description: string): ItemCharges | null {
  const count = firstCount(description);
  if (count === null) {
    return null;
  }
  return typeof count === 'number'
    ? { maximum: count, recharge: rechargeIn(description), start: 'full' }
    : { maximum: highestRoll(count), recharge: rechargeIn(description), start: count };
}

function firstCount(description: string): Count | null {
  for (const pattern of CHARGE_COUNTS) {
    for (const match of description.matchAll(pattern)) {
      const count = countOf(match[1] ?? '');
      if (count !== null) {
        return count;
      }
    }
  }
  return null;
}

/** „Er erhält täglich im Morgengrauen 1W6+4 verbrauchte Ladungen zurück.“ */
function rechargeIn(description: string): ItemRecharge | null {
  const match = RECHARGE.exec(description);
  if (match === null) {
    return null;
  }
  const amount = match[1] === undefined ? countOf(match[2] ?? '') : 'all';
  return amount === null ? null : { on: 'dawn', amount };
}

function countOf(text: string): Count | null {
  if (DICE.test(text)) {
    return { dice: text.replace('−', '-') };
  }
  if (/^\d+$/.test(text)) {
    return Number(text);
  }
  return NUMBER_WORDS[text.toLowerCase()] ?? null;
}

function highestRoll({ dice }: RolledAmount): number {
  const [, count = '1', sides = '1', sign = '+', modifier = '0'] = DICE.exec(dice) ?? [];
  const bonus = sign === '+' ? Number(modifier) : -Number(modifier);
  return Number(count) * Number(sides) + bonus;
}
