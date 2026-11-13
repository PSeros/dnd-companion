import type { Ability } from '../abilities/abilityScore';
import type { EffectChange } from '../effects/effectChange';
import type { Skill } from '../proficiency/skill';
import type { RechargeTrigger } from '../rest/resourcePool';
import type { ActionTargets, EntryAction, EntryToggle, TemporaryHitPointsAmount } from './entryMechanics';
import type { ArmorCondition } from './feature';

/** Ein gewürfelter Betrag wie „1W6+4“: Die Runde würfelt am Tisch und tippt das Ergebnis ein. */
export interface RolledAmount {
  readonly dice: string;
}

/** Morgengrauen läuft mit der langen Rast. */
export interface ItemRecharge {
  readonly on: RechargeTrigger;
  readonly amount: 'all' | number | RolledAmount;
}

export interface ItemCharges {
  readonly maximum: number;
  /** null: lädt nicht von selbst auf */
  readonly recharge: ItemRecharge | null;
  /** Bestand beim Hinzufügen */
  readonly start: 'full' | 'empty' | RolledAmount;
  /** Nach erlittenem Schaden ein Angebot, ⌊Schaden ÷ `divisor`⌋ Ladungen zu sammeln (Seelenamulett) */
  readonly gainOnDamage?: { readonly divisor: number };
  /** Aufladen um einen eingetippten Betrag (Zepter der Absorption) */
  readonly gainEntered?: true;
}

/** Wirkt angelegt und, wenn verlangt, eingestimmt; `when` wie bei Merkmalen */
export interface ItemPassive {
  readonly change: EffectChange;
  readonly when?: ArmorCondition;
}

/**
 * Wie bei Zaubern und Merkmalen, dazu Heilung und temporäre TP in Höhe der eben verbrauchten Ladungen (Seelenamulett:
 * alle Ladungen als temporäre TP).
 */
export type ItemAction =
  | EntryAction
  | { readonly kind: 'heal'; readonly targets: ActionTargets; readonly amount: 'spentCharges' }
  | { readonly kind: 'temporaryHitPoints'; readonly targets: ActionTargets; readonly amount: 'spentCharges' };

export type ItemPowerEffect =
  /** Ein Zauber aus dem Gegenstand, ohne Zauberplatz; fester Grad, SG und Angriff nur, wenn der Gegenstand sie nennt */
  | {
      readonly kind: 'spell';
      readonly spell: string;
      readonly level?: number;
      readonly saveDc?: number;
      readonly attackBonus?: number;
    }
  /** Leer: Benutzen zählt nur die Kosten, die Wirkung bleibt Text. */
  | { readonly kind: 'actions'; readonly actions: readonly ItemAction[] }
  /** Dauerhaft, als eigene Anpassung am Charakter (Handbuch der körperlichen Gesundheit) */
  | { readonly kind: 'adjustment'; readonly change: EffectChange };

/**
 * Was ein Benutzen kostet: feste Ladungen (bei Zaubern `perLevelAbove` mehr je Grad bis `maxLevel`), eine gewählte
 * Ladungszahl, alle Ladungen, ein Stück oder nichts.
 */
export type ItemPowerCost =
  | { readonly kind: 'free' }
  | {
      readonly kind: 'charges';
      readonly amount: number;
      readonly perLevelAbove?: number;
      readonly maxLevel?: number;
    }
  | { readonly kind: 'chosenCharges'; readonly min: number; readonly max: number }
  | { readonly kind: 'allCharges' }
  | { readonly kind: 'consume' };

/** Ein eigener Vorrat ohne Ladungen (einmal je Morgengrauen) */
export interface ItemPowerUses {
  readonly count: number;
  readonly recharge: RechargeTrigger;
}

/** Eine Eigenschaft zum Benutzen; der Name ist innerhalb des Gegenstands eindeutig. */
export interface ItemPower {
  /** Bei Zaubern der Zaubername der Fassung */
  readonly name: string;
  readonly effect: ItemPowerEffect;
  readonly cost: ItemPowerCost;
  readonly uses?: ItemPowerUses;
}

/** Eine Sorte, beim Hinzufügen je Exemplar gewählt (Trank des Widerstands: Feuer); ergänzt die festen Werte */
export interface ItemVariant {
  readonly name: string;
  readonly passive: readonly ItemPassive[];
  readonly powers: readonly ItemPower[];
}

export interface ItemGrants {
  readonly savingThrows: readonly Ability[];
  readonly skills: readonly Skill[];
  /** Wie der Text einer Klasse: „Langbogen, Kurzbogen“ */
  readonly weapons: readonly string[];
}

/** Was ein Gegenstand über seinen Text hinaus tut */
export interface ItemMechanics {
  readonly passive: readonly ItemPassive[];
  readonly powers: readonly ItemPower[];
  /** Schalter wie bei Merkmalen (Flammenzunge); sie gelten je Exemplar. */
  readonly toggles: readonly EntryToggle[];
  readonly grants: ItemGrants;
  readonly variants: readonly ItemVariant[];
  /** Zauber und Grad stehen am Exemplar (Zauberschriftrolle). */
  readonly spellScroll?: true;
  /** Die Grundrüstung verliert Nachteil beim Schleichen und Stärkevoraussetzung (Mithral). */
  readonly unhinderedArmor?: true;
}

export const NO_ITEM_GRANTS: ItemGrants = { savingThrows: [], skills: [], weapons: [] };

export const NO_ITEM_MECHANICS: ItemMechanics = {
  passive: [],
  powers: [],
  toggles: [],
  grants: NO_ITEM_GRANTS,
  variants: [],
};

/** Feste Ladungen, voll beim Hinzufügen, ohne Aufladung: so lesen sich Ladungen aus Text und älteren Daten */
export function plainCharges(maximum: number): ItemCharges {
  return { maximum, recharge: null, start: 'full' };
}

/** Nur passive Werte: so lesen sich Gegenstände von früher, die nur `changes` kannten */
export function passiveMechanics(changes: readonly EffectChange[]): ItemMechanics {
  return { ...NO_ITEM_MECHANICS, passive: changes.map((change) => ({ change })) };
}

/** Temporäre TP als fester Betrag in der Formel der Zauber */
export function fixedTemporaryHitPoints(amount: number): TemporaryHitPointsAmount {
  return { perLevel: 0, ability: null, base: amount };
}
