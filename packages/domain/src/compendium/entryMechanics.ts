import type { Ability } from '../abilities/abilityScore';
import type { EffectChange } from '../effects/effectChange';
import type { RechargeTrigger } from '../rest/resourcePool';

/** Wie viele Ziele eine Wirkung erreicht; `perSlotAbove` zählt je Platz-Grad über dem Zaubergrad dazu. */
export interface ActionTargets {
  readonly allies: number;
  readonly perSlotAbove: number;
}

export interface ActionDuration {
  readonly concentration: boolean;
  /** null = bis jemand die Wirkung beendet */
  readonly rounds: number | null;
}

/** Temporäre TP: Stufe × `perLevel`, dazu auf Wunsch ein Attributsmodifikator */
export interface TemporaryHitPointsAmount {
  readonly perLevel: number;
  readonly ability: Ability | null;
}

/** Was beim Wirken oder per Knopf passiert */
export type EntryAction =
  | {
      readonly kind: 'effect';
      readonly targets: ActionTargets;
      readonly duration: ActionDuration;
      readonly changes: readonly EffectChange[];
    }
  /** `entered`: Der Betrag wird am Tisch gewürfelt und eingetippt. */
  | { readonly kind: 'heal'; readonly targets: ActionTargets; readonly amount: 'entered' | number }
  | { readonly kind: 'temporaryHitPoints'; readonly targets: ActionTargets; readonly amount: TemporaryHitPointsAmount }
  /**
   * Namen je Regelversion, aufgelöst gegen das Bestiarium. `exclusive`: Neu gewirkt ersetzt der Eintrag, was er selbst
   * gerufen hat (es gibt nur einen Vertrauten); andere Quellen bleiben unberührt.
   */
  | {
      readonly kind: 'summon';
      readonly creatures: readonly string[];
      readonly count: number;
      readonly exclusive: boolean;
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
