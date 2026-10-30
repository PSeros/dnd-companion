import type { ItemCategory, ItemRarity } from '@dnd/domain';

/** Die Zeile unter dem Namen eines magischen Gegenstands, z. B. „Ring, selten (erfordert Einstimmung)“ */
export interface ItemTypeLine {
  readonly category: ItemCategory;
  /** „beliebiges Schwert“, „Schild“ – was in Klammern hinter der Art steht */
  readonly variant: string | null;
  /** Mehrere Seltenheiten ohne Bonus (Horn von Walhalla) ergeben `varies`. */
  readonly rarity: ItemRarity;
  /** Bei „+1, +2 oder +3“: die Seltenheit je Bonus */
  readonly bonusRarities: readonly { readonly bonus: number; readonly rarity: ItemRarity }[];
  readonly attunement: boolean;
  /** „durch einen Zauberwirker“, „nächtliche Einstimmung unter freiem Himmel“ */
  readonly attunementRequirement: string | null;
  /** Text, den der Extraktor ohne Leerzeile an die Typzeile gehängt hat (2024) */
  readonly rest: string;
}

const CATEGORIES: Readonly<Record<string, ItemCategory>> = {
  'Wundersamer Gegenstand': 'wondrous',
  Waffe: 'weapon',
  Ring: 'ring',
  Trank: 'potion',
  Rüstung: 'armor',
  Zauberstab: 'wand',
  Stab: 'staff',
  Zepter: 'rod',
  Schriftrolle: 'scroll',
};

const RARITIES: Readonly<Record<string, ItemRarity>> = {
  gewöhnlich: 'common',
  ungewöhnlich: 'uncommon',
  selten: 'rare',
  'sehr selten': 'veryRare',
  legendär: 'legendary',
  artefakt: 'artifact',
  'seltenheit variiert': 'varies',
  variiert: 'varies',
};

const CATEGORY = Object.keys(CATEGORIES).join('|');
const RARITY_WORD = 'sehr selten|ungewöhnlich|gewöhnlich|selten|legendär|artefakt|seltenheit variiert|variiert';
/** Eine Seltenheit, optional mit Zusatz wie „(+1)“ – aber nicht die Einstimmung in Klammern */
const RARITY_PART = `(?:${RARITY_WORD})(?: \\((?!erfordert)[^)]*\\))?`;
const TYPE_LINE = new RegExp(
  `^(${CATEGORY})(?: \\(([^)]*)\\))?, (${RARITY_PART}(?:(?:,? oder |, )${RARITY_PART})*)` +
    '(?: \\(erfordert ([^)]*)\\))?(?: (.*))?$',
  'i',
);

/** null, wenn die Zeile keine Typzeile ist – etwa der Wertekasten einer Kreatur im Text eines Gegenstands */
export function parseItemTypeLine(line: string): ItemTypeLine | null {
  const match = TYPE_LINE.exec(line.trim());
  const category = match?.[1] === undefined ? undefined : CATEGORIES[match[1]];
  if (match === null || category === undefined || match[3] === undefined) {
    return null;
  }
  const attunement = match[4];
  return {
    category,
    variant: match[2] ?? null,
    ...rarityOf(match[3]),
    attunement: attunement !== undefined,
    attunementRequirement: attunementRequirementOf(attunement),
    rest: match[5]?.trim() ?? '',
  };
}

/** „ungewöhnlich (+1), selten (+2) oder sehr selten (+3)“ */
function rarityOf(text: string): Pick<ItemTypeLine, 'rarity' | 'bonusRarities'> {
  const parts = [...text.matchAll(new RegExp(`(${RARITY_WORD})(?: \\(([^)]*)\\))?`, 'gi'))];
  const bonusRarities = parts.flatMap((part) => {
    const bonus = /^\+(\d)$/.exec(part[2] ?? '')?.[1];
    const rarity = RARITIES[(part[1] ?? '').toLowerCase()];
    return bonus === undefined || rarity === undefined ? [] : [{ bonus: Number(bonus), rarity }];
  });
  const [single] = parts;
  const rarity = parts.length === 1 && single?.[1] !== undefined ? RARITIES[single[1].toLowerCase()] : 'varies';
  return { rarity: rarity ?? 'varies', bonusRarities };
}

/** „Einstimmung durch einen Barden“ → „durch einen Barden“; ohne Zusatz null */
function attunementRequirementOf(text: string | undefined): string | null {
  if (text === undefined) {
    return null;
  }
  const requirement = text.replace(/^Einstimmung\s*/, '').trim();
  return requirement === '' ? null : requirement;
}
