import type { Edition } from '../campaign/edition';
import type { Ability } from '../abilities/abilityScore';
import type { DamageType } from '../combat/damage';
import type { Coin } from '../inventory/coins';
import type { ContentSource } from './contentSource';
import type { ItemCharges, ItemMechanics } from './itemMechanics';

/** Wie die Schatzkammer Gegenstände gliedert; magische Waffen und Rüstungen sind `weapon` bzw. `armor`. */
export const ITEM_CATEGORIES = [
  'weapon',
  'armor',
  'gear',
  'tool',
  'potion',
  'ring',
  'rod',
  'scroll',
  'staff',
  'wand',
  'wondrous',
] as const;
export type ItemCategory = (typeof ITEM_CATEGORIES)[number];

export const ITEM_RARITIES = ['common', 'uncommon', 'rare', 'veryRare', 'legendary', 'artifact', 'varies'] as const;
export type ItemRarity = (typeof ITEM_RARITIES)[number];

export const WEAPON_PROPERTIES = [
  'ammunition',
  'finesse',
  'heavy',
  'light',
  'loading',
  'reach',
  'special',
  'thrown',
  'twoHanded',
  'versatile',
  /** Wie Finesse, nur mit Charisma: Hexenmeister mit Pakt der Klinge (nur bei eigenen Gegenständen) */
  'pactOfTheBlade',
] as const;
export type WeaponProperty = (typeof WEAPON_PROPERTIES)[number];

export const ARMOR_TYPES = ['light', 'medium', 'heavy', 'shield'] as const;
export type ArmorType = (typeof ARMOR_TYPES)[number];

export interface ItemCost {
  readonly amount: number;
  readonly coin: Coin;
}

/** Ein Schadensteil wie „1W8 Hieb“ */
export interface DamagePart {
  readonly dice: string;
  readonly type: DamageType;
}

export interface WeaponStats {
  readonly category: 'simple' | 'martial';
  readonly kind: 'melee' | 'ranged';
  /** Fest eingestelltes Angriffsattribut; null = nach den Regeln (Finesse, Fernkampf, Pakt der Klinge) */
  readonly ability: Ability | null;
  /** null bei Waffen ohne Schaden (Netz); nur dieser Teil bekommt den Attributsmodifikator */
  readonly damage: DamagePart | null;
  /** Weitere Schadensteile ohne Modifikator, z. B. „+ 1W4 Gift“ */
  readonly extraDamage: readonly DamagePart[];
  /** Schadenswürfel bei zweihändiger Führung (Eigenschaft Vielseitig) */
  readonly versatileDice: string | null;
  /** Reichweite in Metern bei Wurf- und Fernkampfwaffen */
  readonly range: { readonly normal: number; readonly long: number } | null;
  readonly properties: readonly WeaponProperty[];
  /** Die Eigenschaften wie im Regelwerk, z. B. „Leicht, Wurfwaffe (Reichweite 6/18)“ */
  readonly propertiesText: string;
  /** 2024: Meisterschaftseigenschaft, z. B. „Plagen“ */
  readonly mastery: string | null;
}

export interface ArmorStats {
  readonly type: ArmorType;
  /** Grundwert der Rüstungsklasse; beim Schild der Bonus */
  readonly armorClass: number;
  /** Nötiger Stärkewert, sonst sinkt die Bewegungsrate */
  readonly strength: number | null;
  readonly stealthDisadvantage: boolean;
}

export interface ContainerStats {
  /** Fassungsvermögen in Kilogramm; null = nicht angegeben */
  readonly capacity: number | null;
  /** Der Inhalt zählt nicht zur Traglast (Nimmervoller Beutel). */
  readonly weightless: boolean;
}

/** Ein Gegenstand eines Ausrüstungspakets, über seine Kennung */
export interface PackContent {
  readonly slug: string;
  readonly quantity: number;
}

/** Ein Gegenstand der Schatzkammer – Ausrüstung, Waffe, Rüstung oder magischer Gegenstand */
export interface Item {
  /** Global eindeutig: `${edition}:${slug}` */
  readonly id: string;
  readonly slug: string;
  readonly source: ContentSource;
  readonly edition: Edition;
  readonly name: string;
  readonly category: ItemCategory;
  /** null = nichtmagisch */
  readonly rarity: ItemRarity | null;
  /** Einschränkung der Art wie im Regelwerk, z. B. „beliebiges Schwert“ */
  readonly variant: string | null;
  readonly attunement: boolean;
  /** Wer sich einstimmen kann, z. B. „durch einen Zauberwirker“ */
  readonly attunementRequirement: string | null;
  readonly cost: ItemCost | null;
  /** Kilogramm pro Stück; null = nicht angegeben */
  readonly weight: number | null;
  /** So viele Stück werden zusammen verkauft (20 Bolzen); die Kosten gelten für alle. */
  readonly bundle: number;
  readonly weapon: WeaponStats | null;
  readonly armor: ArmorStats | null;
  /** Magischer Bonus (+1 bis +3) auf Angriff und Schaden einer Waffe oder auf die RK von Rüstung und Schild */
  readonly bonus: number | null;
  readonly container: ContainerStats | null;
  /** Inhalt eines Ausrüstungspakets; leer bei allen anderen */
  readonly contents: readonly PackContent[];
  /** null = keine Ladungen */
  readonly charges: ItemCharges | null;
  /** Was der Gegenstand über seinen Text hinaus tut: passiv am Körper, zum Benutzen, als Schalter, gewährt */
  readonly mechanics: ItemMechanics;
  /** Markdown */
  readonly description: string;
}

export function isMagicItem(item: Pick<Item, 'rarity'>): boolean {
  return item.rarity !== null;
}

/** Magische Waffen und Rüstungen wie „Rüstung, +1“ brauchen eine Grundwaffe bzw. -rüstung mit ihren Werten. */
export function needsBaseItem(item: Pick<Item, 'category' | 'weapon' | 'armor'>): boolean {
  return (item.category === 'weapon' && item.weapon === null) || (item.category === 'armor' && item.armor === null);
}

/** Ob ein nichtmagischer Gegenstand als Grundlage für einen magischen taugt (Waffe zu Waffe, Rüstung zu Rüstung) */
export function isBaseItemFor(candidate: Item, magicItem: Pick<Item, 'category' | 'edition'>): boolean {
  if (candidate.rarity !== null || candidate.edition !== magicItem.edition) {
    return false;
  }
  return magicItem.category === 'weapon' ? candidate.weapon !== null : candidate.armor !== null;
}
