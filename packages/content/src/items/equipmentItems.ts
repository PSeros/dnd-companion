import {
  type ArmorType,
  type ContainerStats,
  contentId,
  type Edition,
  type Item,
  type ItemCategory,
  type ItemRarity,
  NO_ITEM_MECHANICS,
  normalizeSearchText,
  slugify,
  type WeaponProperty,
} from '@dnd/domain';
import {
  parseArmorClass,
  parseCost,
  parseDamage,
  parseStrength,
  parseWeaponProperties,
  parseWeight,
} from './equipmentValues';

/** Zeilen der Ausrüstungstabellen in der Schreibweise des Regelwerks – kuratiert, weil der Extraktor sie zerlegt */
export interface WeaponRow {
  readonly name: string;
  readonly category: 'simple' | 'martial';
  readonly kind: 'melee' | 'ranged';
  readonly cost: string;
  readonly damage: string;
  readonly weight: string;
  readonly properties: string;
  /** 2024: Meisterschaftseigenschaft */
  readonly mastery?: string;
}

export interface ArmorRow {
  readonly name: string;
  readonly type: ArmorType;
  readonly cost: string;
  readonly armorClass: string;
  readonly strength: string;
  readonly stealth: string;
  readonly weight: string;
  /** Name der Beschreibung im Text, wenn er anders lautet („Leder“ für die Lederrüstung) */
  readonly describedAs?: string;
}

export interface GearRow {
  readonly name: string;
  readonly cost: string;
  readonly weight: string;
  readonly category?: ItemCategory;
  /** Nur bei magischer Ausrüstung wie dem Heiltrank (2024) */
  readonly rarity?: ItemRarity;
  /** So viele Stück zu diesem Preis; das Gewicht gilt für alle zusammen */
  readonly bundle?: number;
  readonly container?: ContainerStats;
  /** Name der Beschreibung im Text, wenn er anders lautet als in der Tabelle */
  readonly describedAs?: string;
}

export interface PackRow {
  readonly name: string;
  readonly cost: string;
  /** Name und Anzahl; Gegenstände, die es nicht als Eintrag gibt, nennt nur die Beschreibung. */
  readonly contents: readonly (readonly [name: string, quantity: number])[];
}

export interface EquipmentContext {
  readonly source: 'srd51' | 'srd521';
  readonly edition: Edition;
  /** Beschreibungen nach Name (fette Einleitung bzw. Überschrift im Text) */
  readonly descriptions: ReadonlyMap<string, string>;
  /** Erklärung je Waffeneigenschaft, Markdown */
  readonly propertyTexts: Readonly<Partial<Record<WeaponProperty, string>>>;
  /** 2024: Erklärung je Meisterschaft, nach `descriptionKey` */
  readonly masteryTexts: ReadonlyMap<string, string>;
}

const PROPERTY_LABELS: Readonly<Record<WeaponProperty, string>> = {
  ammunition: 'Geschosse',
  finesse: 'Finesse',
  heavy: 'Schwer',
  light: 'Leicht',
  loading: 'Laden',
  reach: 'Weitreichend',
  special: 'Besonders',
  thrown: 'Wurfwaffe',
  twoHanded: 'Zweihändig',
  versatile: 'Vielseitig',
  pactOfTheBlade: 'Pakt der Klinge',
};

export function weaponItem(row: WeaponRow, context: EquipmentContext): Item {
  const parsed = parseWeaponProperties(row.properties);
  const weapon = {
    category: row.category,
    kind: row.kind,
    damage: parseDamage(row.damage),
    extraDamage: [],
    ability: null,
    ...parsed,
    propertiesText: row.properties,
    mastery: row.mastery ?? null,
  };
  return {
    ...mundane(row.name, context),
    category: 'weapon',
    cost: parseCost(row.cost),
    weight: parseWeight(row.weight),
    weapon,
    description: weaponDescription(row, weapon.properties, context),
  };
}

export function armorItem(row: ArmorRow, context: EquipmentContext): Item {
  return {
    ...mundane(row.name, context),
    category: 'armor',
    cost: parseCost(row.cost),
    weight: parseWeight(row.weight),
    armor: {
      type: row.type,
      armorClass: parseArmorClass(row.armorClass),
      strength: parseStrength(row.strength),
      stealthDisadvantage: row.stealth === 'Nachteil',
    },
    description: descriptionOf(row.describedAs ?? row.name, context),
  };
}

export function gearItem(row: GearRow, context: EquipmentContext): Item {
  const bundle = row.bundle ?? 1;
  const weight = parseWeight(row.weight);
  return {
    ...mundane(row.name, context),
    category: row.category ?? 'gear',
    rarity: row.rarity ?? null,
    cost: parseCost(row.cost),
    weight: weight === null ? null : weight / bundle,
    bundle,
    container: row.container ?? null,
    description: descriptionOf(row.describedAs ?? row.name, context),
  };
}

/** Ein Paket wiegt so viel wie sein Inhalt; beim Hinzufügen kommt der Inhalt einzeln ins Inventar. */
export function packItem(row: PackRow, context: EquipmentContext): Item {
  return {
    ...mundane(row.name, context),
    category: 'gear',
    cost: parseCost(row.cost),
    contents: row.contents.map(([name, quantity]) => ({ slug: slugify(name), quantity })),
    description: descriptionOf(row.name, context),
  };
}

function mundane(name: string, context: EquipmentContext) {
  const slug = slugify(name);
  return {
    id: contentId(context.edition, slug),
    slug,
    source: context.source,
    edition: context.edition,
    name,
    category: 'gear' as ItemCategory,
    rarity: null as ItemRarity | null,
    variant: null,
    attunement: false,
    attunementRequirement: null,
    cost: null,
    weight: null,
    bundle: 1,
    weapon: null,
    armor: null,
    bonus: null,
    container: null,
    contents: [],
    charges: null,
    mechanics: NO_ITEM_MECHANICS,
    description: '',
  };
}

/** Gibt es keine eigene Beschreibung, erklärt der Text die Eigenschaften und die Meisterschaft der Waffe. */
function weaponDescription(row: WeaponRow, properties: readonly WeaponProperty[], context: EquipmentContext): string {
  const own = descriptionOf(row.name, context);
  const explained = properties.flatMap((property) => {
    const text = context.propertyTexts[property];
    return text === undefined ? [] : [`**${PROPERTY_LABELS[property]}:** ${text}`];
  });
  const mastery = row.mastery === undefined ? undefined : context.masteryTexts.get(normalizeSearchText(row.mastery));
  return [
    ...(own === '' ? [] : [own]),
    ...explained,
    ...(mastery === undefined ? [] : [`**Meisterschaft – ${row.mastery}:** ${mastery}`]),
  ].join('\n\n');
}

/** Sucht die Beschreibung unter dem Namen und – falls nötig – ohne Zusatz in Klammern („Öl (Flasche)“ → „Öl“). */
function descriptionOf(name: string, context: EquipmentContext): string {
  const keys = [name, name.replace(/\s*\(.*\)$/, '')].map(normalizeSearchText);
  for (const key of keys) {
    const text = context.descriptions.get(key);
    if (text !== undefined) {
      return text;
    }
  }
  return '';
}
