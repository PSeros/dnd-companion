import {
  type Ability,
  type ArmorType,
  type Coin,
  type CustomItem,
  type DamagePart,
  type DamageType,
  type Item,
  type ItemCategory,
  type ItemMechanics,
  type ItemRarity,
  type WeaponProperty,
  type WeaponStats,
} from '@dnd/domain';
import {
  EMPTY_ITEM_MECHANICS_DRAFT,
  itemMechanicsDraftOf,
  itemMechanicsOf,
  type ItemMechanicsDraft,
} from './itemMechanicsDraft';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Die Eingaben des Editors – Zahlen bleiben Text, bis gespeichert wird. */
export interface ItemDraft {
  readonly name: string;
  readonly category: ItemCategory;
  readonly rarity: ItemRarity | null;
  readonly weight: string;
  readonly costAmount: string;
  readonly costCoin: Coin;
  readonly attunement: boolean;
  readonly container: boolean;
  readonly weapon: WeaponDraft;
  readonly armor: ArmorDraft;
  readonly bonus: number | null;
  readonly mechanics: ItemMechanicsDraft;
  readonly description: string;
}

export interface WeaponDraft {
  readonly category: WeaponStats['category'];
  readonly kind: WeaponStats['kind'];
  /** null = nach den Regeln (Finesse, Fernkampf, Pakt der Klinge) */
  readonly ability: Ability | null;
  /** Der erste Teil ist der Grundschaden mit Attributsmodifikator, die übrigen kommen ohne dazu. */
  readonly damage: readonly DamagePart[];
  readonly versatileDice: string;
  readonly rangeNormal: string;
  readonly rangeLong: string;
  readonly properties: readonly WeaponProperty[];
  readonly mastery: string;
}

export interface ArmorDraft {
  readonly type: ArmorType;
  readonly armorClass: string;
  readonly strength: string;
  readonly stealthDisadvantage: boolean;
}

/** Würfelschreibweise wie im Regelwerk: „1W8“, „2W6“ oder ein fester Wert wie „1“ */
export const DICE_PATTERN = '\\d{1,2}(W\\d{1,3})?';

const EMPTY_WEAPON: WeaponDraft = {
  category: 'simple',
  kind: 'melee',
  ability: null,
  damage: [{ dice: '1W6', type: 'slashing' }],
  versatileDice: '',
  rangeNormal: '',
  rangeLong: '',
  properties: [],
  mastery: '',
};

const EMPTY_ARMOR: ArmorDraft = { type: 'light', armorClass: '11', strength: '', stealthDisadvantage: false };

export const EMPTY_DRAFT: ItemDraft = {
  name: '',
  category: 'gear',
  rarity: null,
  weight: '',
  costAmount: '',
  costCoin: 'gp',
  attunement: false,
  container: false,
  weapon: EMPTY_WEAPON,
  armor: EMPTY_ARMOR,
  bonus: null,
  mechanics: EMPTY_ITEM_MECHANICS_DRAFT,
  description: '',
};

/** Zum Bearbeiten: ein gespeicherter Gegenstand als Eingaben */
export function draftOf(item: CustomItem): ItemDraft {
  return {
    name: item.name,
    category: item.category,
    rarity: item.rarity,
    weight: numberText(item.weight),
    costAmount: numberText(item.cost?.amount ?? null),
    costCoin: item.cost?.coin ?? 'gp',
    attunement: item.attunement,
    container: item.container,
    weapon: item.weapon === null ? EMPTY_WEAPON : weaponDraftOf(item.weapon),
    armor: item.armor === null ? EMPTY_ARMOR : armorDraftOf(item.armor),
    bonus: item.bonus,
    mechanics: itemMechanicsDraftOf(item),
    description: item.description,
  };
}

/**
 * Eine Vorlage aus der Schatzkammer übernimmt alle Werte. Magische Waffen ohne eigene Werte („Flammenzunge“) lassen
 * die bisherigen Waffen- bzw. Rüstungswerte stehen; Mithral nimmt ihnen Stärkevoraussetzung und Nachteil beim
 * Schleichen.
 */
export function draftFromTemplate(current: ItemDraft, template: Item): ItemDraft {
  const armor = template.armor === null ? current.armor : armorDraftOf(template.armor);
  return {
    ...draftOf({
      ...template,
      mechanics: withoutUnhinderedArmor(template.mechanics),
      container: template.container !== null,
    }),
    weapon: template.weapon === null ? current.weapon : weaponDraftOf(template.weapon),
    armor: template.mechanics.unhinderedArmor === true ? { ...armor, strength: '', stealthDisadvantage: false } : armor,
  };
}

function withoutUnhinderedArmor({ unhinderedArmor: _unhindered, ...mechanics }: ItemMechanics): ItemMechanics {
  return mechanics;
}

/** Was gespeichert wird: nur die Werte, die zur Art passen. */
export function customItemOf(draft: ItemDraft, t: Translate): CustomItem {
  const amount = optionalNumber(draft.costAmount);
  return {
    name: draft.name.trim(),
    category: draft.category,
    rarity: draft.rarity,
    weight: optionalNumber(draft.weight),
    cost: amount === null ? null : { amount, coin: draft.costCoin },
    attunement: draft.attunement,
    container: draft.container,
    weapon: draft.category === 'weapon' ? weaponOf(draft.weapon, t) : null,
    armor: draft.category === 'armor' ? armorOf(draft.armor) : null,
    bonus: draft.category === 'weapon' || draft.category === 'armor' ? draft.bonus : null,
    ...itemMechanicsOf(draft.mechanics),
    description: draft.description.trim(),
  };
}

/** „Finesse, Leicht, Vielseitig (1W10), Wurfwaffe (Reichweite 6/18)“ – wie die Eigenschaften im Regelwerk */
export function propertiesTextOf(weapon: WeaponDraft, t: Translate): string {
  return weapon.properties
    .map((property) => {
      const label = t(`itemEditor.properties.${property}`);
      if (property === 'versatile' && weapon.versatileDice.trim() !== '') {
        return `${label} (${weapon.versatileDice.trim()})`;
      }
      if ((property === 'thrown' || property === 'ammunition') && rangeOf(weapon) !== null) {
        return `${label} (${t('itemEditor.rangeText', { normal: weapon.rangeNormal, long: weapon.rangeLong })})`;
      }
      return label;
    })
    .join(', ');
}

export function withDamagePart(weapon: WeaponDraft, type: DamageType): WeaponDraft {
  return { ...weapon, damage: [...weapon.damage, { dice: '1W4', type }] };
}

export function withoutDamagePart(weapon: WeaponDraft, index: number): WeaponDraft {
  return { ...weapon, damage: weapon.damage.filter((_, position) => position !== index) };
}

export function withDamagePartChanged(weapon: WeaponDraft, index: number, part: DamagePart): WeaponDraft {
  return { ...weapon, damage: weapon.damage.map((current, position) => (position === index ? part : current)) };
}

export function withPropertyToggled(weapon: WeaponDraft, property: WeaponProperty): WeaponDraft {
  const properties = weapon.properties.includes(property)
    ? weapon.properties.filter((candidate) => candidate !== property)
    : [...weapon.properties, property];
  return { ...weapon, properties };
}

function weaponOf(weapon: WeaponDraft, t: Translate): WeaponStats {
  const [damage, ...extraDamage] = weapon.damage.map((part) => ({ ...part, dice: part.dice.trim() }));
  const versatile = weapon.properties.includes('versatile') ? weapon.versatileDice.trim() : '';
  return {
    category: weapon.category,
    kind: weapon.kind,
    ability: weapon.ability,
    damage: damage ?? null,
    extraDamage,
    versatileDice: versatile === '' ? null : versatile,
    range: rangeOf(weapon),
    properties: weapon.properties,
    propertiesText: propertiesTextOf(weapon, t),
    mastery: weapon.mastery.trim() === '' ? null : weapon.mastery.trim(),
  };
}

function rangeOf(weapon: WeaponDraft): WeaponStats['range'] {
  const normal = optionalNumber(weapon.rangeNormal);
  const long = optionalNumber(weapon.rangeLong);
  return normal === null ? null : { normal, long: long ?? normal };
}

function armorOf(armor: ArmorDraft): CustomItem['armor'] {
  return {
    type: armor.type,
    armorClass: optionalNumber(armor.armorClass) ?? 0,
    strength: optionalNumber(armor.strength),
    stealthDisadvantage: armor.stealthDisadvantage,
  };
}

function weaponDraftOf(weapon: WeaponStats): WeaponDraft {
  return {
    category: weapon.category,
    kind: weapon.kind,
    ability: weapon.ability,
    damage: [...(weapon.damage === null ? [] : [weapon.damage]), ...weapon.extraDamage],
    versatileDice: weapon.versatileDice ?? '',
    rangeNormal: numberText(weapon.range?.normal ?? null),
    rangeLong: numberText(weapon.range?.long ?? null),
    properties: weapon.properties,
    mastery: weapon.mastery ?? '',
  };
}

function armorDraftOf(armor: NonNullable<CustomItem['armor']>): ArmorDraft {
  return {
    type: armor.type,
    armorClass: String(armor.armorClass),
    strength: numberText(armor.strength),
    stealthDisadvantage: armor.stealthDisadvantage,
  };
}

export function numberText(value: number | null): string {
  return value === null ? '' : String(value).replace('.', ',');
}

/** Deutsches Komma wie im Regelwerk („0,5“); leer = nicht angegeben */
export function optionalNumber(text: string): number | null {
  const normalized = text.trim().replace(',', '.');
  return normalized === '' ? null : Number(normalized);
}
