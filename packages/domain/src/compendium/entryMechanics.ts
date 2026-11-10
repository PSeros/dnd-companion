import type { Ability } from '../abilities/abilityScore';
import type { EffectCondition } from '../effects/effect';
import type { EffectChange } from '../effects/effectChange';
import type { RechargeTrigger } from '../rest/resourcePool';
import type { RestKind } from '../rest/restKind';

/** „Jede Kreatur deiner Wahl“: so viele, dass der Dialog keine Höchstzahl mehr nennt */
export const ANY_NUMBER_OF_ALLIES = 99;

/** Wie viele Ziele eine Wirkung erreicht; `perSlotAbove` zählt je Platz-Grad über dem Zaubergrad dazu. */
export interface ActionTargets {
  readonly allies: number;
  readonly perSlotAbove: number;
  /** Reichweite „Selbst“: Ziel ist nur der Wirkende. */
  readonly self?: true;
}

export interface ActionDuration {
  readonly concentration: boolean;
  /** null = bis jemand die Wirkung beendet */
  readonly rounds: number | null;
  /** Bei `rounds: null` für Dauern von 8 oder 24 Stunden: Die Wirkung endet mit dieser Rast. */
  readonly endsOnRest?: RestKind;
  /** Die Wirkung hält nur, solange das Ziel temporäre TP hat (Rüstung von Agathys). */
  readonly whileTemporaryHitPoints?: true;
}

/** Eine Wahl beim Wirken, etwa die Schadensart; ihre Änderungen kommen zu den festen dazu. */
export interface EffectVariant {
  readonly name: string;
  readonly changes: readonly EffectChange[];
}

/** Ab diesem Platz-Grad gelten diese Änderungen statt der festen; der höchste passende Grad gewinnt. */
export interface SlotChanges {
  readonly minSlot: number;
  readonly changes: readonly EffectChange[];
}

/** Temporäre TP: Stufe × `perLevel` plus Attributsmodifikator plus `base`, dazu `perSlotAbove` je Grad darüber */
export interface TemporaryHitPointsAmount {
  readonly perLevel: number;
  readonly ability: Ability | null;
  readonly base?: number;
  readonly perSlotAbove?: number;
}

export type EffectAction = Extract<EntryAction, { readonly kind: 'effect' }>;
export type HealAction = Extract<EntryAction, { readonly kind: 'heal' }>;
export type TemporaryHitPointsAction = Extract<EntryAction, { readonly kind: 'temporaryHitPoints' }>;
export type SummonAction = Extract<EntryAction, { readonly kind: 'summon' }>;
export type RemoveConditionsAction = Extract<EntryAction, { readonly kind: 'removeConditions' }>;

/** Was beim Wirken oder per Knopf passiert */
export type EntryAction =
  | {
      readonly kind: 'effect';
      readonly targets: ActionTargets;
      readonly duration: ActionDuration;
      readonly changes: readonly EffectChange[];
      /** Die Wirkung legt diesen Zustand auf die Ziele (Unsichtbarkeit). */
      readonly condition?: EffectCondition;
      /** Genau eine davon wird beim Wirken gewählt. */
      readonly variants?: readonly EffectVariant[];
      readonly higherSlots?: readonly SlotChanges[];
    }
  /** `entered`: Der Betrag wird am Tisch gewürfelt und eingetippt. Ein fester Betrag steigt um `perSlotAbove` je Grad. */
  | {
      readonly kind: 'heal';
      readonly targets: ActionTargets;
      readonly amount: 'entered' | number;
      readonly perSlotAbove?: number;
    }
  | {
      readonly kind: 'temporaryHitPoints';
      readonly targets: ActionTargets;
      readonly amount: TemporaryHitPointsAmount | 'entered';
    }
  /**
   * Namen je Regelversion, aufgelöst gegen das Bestiarium. `exclusive`: Neu gewirkt ersetzt der Eintrag, was er selbst
   * gerufen hat (es gibt nur einen Vertrauten); andere Quellen bleiben unberührt. `perSlotAbove` erhöht die Höchstzahl.
   */
  | {
      readonly kind: 'summon';
      readonly creatures: readonly string[];
      readonly count: number;
      readonly exclusive: boolean;
      readonly perSlotAbove?: number;
    }
  /** Beendet Zustände bei den Zielen: alle genannten oder, bei `pick: 'one'`, den beim Wirken gewählten */
  | {
      readonly kind: 'removeConditions';
      readonly targets: ActionTargets;
      readonly conditions: readonly EffectCondition[];
      readonly pick: 'one' | 'all';
    };

/** Ein Schalter im Reiter Merkmale; solange er an ist, gelten die Änderungen. */
export interface EntryToggle {
  readonly changes: readonly EffectChange[];
}

/** Ein gewährter Zauber bringt seine eigene Wirkung mit. */
export interface GrantedSpell {
  readonly name: string;
  readonly uses: number;
  readonly recharge: RechargeTrigger;
}

export interface EntryGrants {
  readonly spells: readonly GrantedSpell[];
  readonly savingThrows: readonly Ability[];
}

/** Was ein Zauber oder Merkmal über seinen Text hinaus tut: ausgelöst (`actions`, `toggles`) und gewährt (`grants`) */
export interface EntryMechanics {
  readonly actions: readonly EntryAction[];
  readonly toggles: readonly EntryToggle[];
  readonly grants: EntryGrants;
}

export const NO_ENTRY_MECHANICS: EntryMechanics = {
  actions: [],
  toggles: [],
  grants: { spells: [], savingThrows: [] },
};

export function hasEntryMechanics({ actions, toggles, grants }: EntryMechanics): boolean {
  return [actions, toggles, grants.spells, grants.savingThrows].some((entries) => entries.length > 0);
}
