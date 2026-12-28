import type { Ability } from '../abilities/abilityScore';
import type { EffectCondition, EffectDuration } from '../effects/effect';
import type { EffectChange } from '../effects/effectChange';
import type { ScaledChange } from '../effects/scaledChange';
import type { Skill } from '../proficiency/skill';
import type { CreatureType } from './monster';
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

/** Eine Möglichkeit beim Beschwören nach Herausforderungsgrad: so viele Kreaturen, jede höchstens mit diesem HG */
export interface ChallengeOption {
  readonly count: number;
  readonly maxChallenge: number;
}

/** Ab diesem Platz-Grad kommen `factor`-mal so viele, und der HG darf um `challengeBonus` höher sein. */
export interface ChallengeStep {
  readonly minSlot: number;
  readonly factor: number;
  readonly challengeBonus: number;
}

/**
 * Statt fester Namen: Kreaturen dieser Arten aus dem Bestiarium, gewählt nach Herausforderungsgrad (Tiere beschwören:
 * 1 × HG 2, 2 × HG 1, 4 × HG ½ oder 8 × HG ¼). Von den Stufen über dem Zaubergrad gilt die höchste erreichte.
 */
export interface SummonByChallenge {
  readonly types: readonly CreatureType[];
  readonly options: readonly ChallengeOption[];
  readonly higherSlots: readonly ChallengeStep[];
}

/** Temporäre TP: Stufe × `perLevel` plus Attributsmodifikator plus `base`, dazu `perSlotAbove` je Grad darüber */
export interface TemporaryHitPointsAmount {
  readonly perLevel: number;
  readonly ability: Ability | null;
  readonly base?: number;
  readonly perSlotAbove?: number;
}

/** Ein Vorrat, den der Wirkende unter den Zielen aufteilt: `total` plus `perLevel` je Klassenstufe (Leben erhalten: 5) */
export interface SharedHealing {
  readonly total: number;
  readonly perLevel?: number;
}

/**
 * Was für einen eingetippten Betrag gewürfelt wird, nur zur Anzeige („3W8 + 4“). `diceByLevel` ([ab Stufe, Würfel]) und
 * `perLevel` folgen der Klassenstufe des Merkmals; `half`: nur die Hälfte zählt (Vampirgriff).
 */
export interface AmountRoll {
  readonly dice?: string;
  readonly diceByLevel?: readonly (readonly [number, string])[];
  readonly bonus?: number;
  readonly perLevel?: number;
  readonly dicePerSlotAbove?: number;
  readonly bonusPerSlotAbove?: number;
  readonly ability?: Ability | 'spellcasting';
  readonly half?: true;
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
      /** Kommen zu `changes` dazu, sobald Stufe und Attribute des Wirkenden feststehen (Kampfrausch-Schaden) */
      readonly scaled?: readonly ScaledChange[];
    }
  /** `entered`: Der Betrag wird am Tisch gewürfelt und eingetippt. Ein fester Betrag steigt um `perSlotAbove` je Grad. */
  | {
      readonly kind: 'heal';
      readonly targets: ActionTargets;
      readonly amount: 'entered' | number;
      readonly perSlotAbove?: number;
      /** Stellt keine TP wieder her, sondern erhöht oder setzt sie (Beistand, Wiederbeleben): Heilboni zählen nicht. */
      readonly withoutBonus?: true;
      /** Statt eines Betrags je Ziel */
      readonly shared?: SharedHealing;
      /** Heilt niemanden über die Hälfte seines TP-Maximums hinaus (Leben erhalten). */
      readonly upToHalf?: true;
      readonly roll?: AmountRoll;
    }
  | {
      readonly kind: 'temporaryHitPoints';
      readonly targets: ActionTargets;
      readonly amount: TemporaryHitPointsAmount | 'entered';
      readonly roll?: AmountRoll;
    }
  /**
   * Namen je Regelversion, aufgelöst gegen das Bestiarium. `exclusive`: Neu gewirkt ersetzt der Eintrag, was er selbst
   * gerufen hat (es gibt nur einen Vertrauten); andere Quellen bleiben unberührt. `perSlotAbove` erhöht die Höchstzahl.
   * Mit `byChallenge` bleiben die Namen leer, und Anzahl und Kreaturen folgen dem Herausforderungsgrad.
   */
  | {
      readonly kind: 'summon';
      readonly creatures: readonly string[];
      readonly count: number;
      readonly exclusive: boolean;
      readonly perSlotAbove?: number;
      readonly byChallenge?: SummonByChallenge;
      /** Kennungen gebundener Homebrew-Kreaturen (`withBoundCreatures`); nie gespeichert */
      readonly bound?: readonly string[];
      /** Nur aus einer Bindung entstanden: Der Eintrag geht auch, ohne etwas zu rufen. */
      readonly optional?: true;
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
  /** Geht nach so vielen Runden von selbst aus; ohne bleibt er an, bis man ihn ausschaltet. */
  readonly rounds?: number;
}

/** Ein Schalter mit Dauer läuft am Zug seines Trägers herunter wie ein Zauber, den er selbst gewirkt hat. */
export function toggleDuration(toggle: EntryToggle, anchorId: string): EffectDuration {
  return toggle.rounds === undefined
    ? { kind: 'untilRemoved' }
    : { kind: 'rounds', remaining: toggle.rounds, total: toggle.rounds, tickOn: 'startOfTurn', anchorId };
}

/**
 * Wie oft ein gewährter Zauber geht: so oft wie angegeben oder wie der Übungsbonus (eigener Vorrat), beliebig oft oder
 * mit Punkten einer Klassenressource (Wilder Gefährte: eine Anwendung der Tiergestalt)
 */
export type GrantedSpellUses = number | 'proficiencyBonus' | 'atWill' | { readonly resource: string };

/** Ein gewährter Zauber bringt seine eigene Wirkung mit. */
export interface GrantedSpell {
  readonly name: string;
  readonly uses: GrantedSpellUses;
  readonly recharge: RechargeTrigger;
  /** Erst ab dieser Stufe des Merkmals: Klassenstufe, sonst Charakterstufe (Höllischer Tadel ab Stufe 3) */
  readonly minLevel?: number;
}

/** Zauber, die ab einer Stufe immer vorbereitet sind und mit normalen Plätzen gewirkt werden (Domänenzauber) */
export interface PreparedSpellGrant {
  readonly minLevel: number;
  readonly names: readonly string[];
}

export interface EntryGrants {
  readonly spells: readonly GrantedSpell[];
  readonly savingThrows: readonly Ability[];
  readonly preparedSpells?: readonly PreparedSpellGrant[];
  /** Übung in diesen Fertigkeiten (Scharfe Sinne: Wahrnehmung) */
  readonly skills?: readonly Skill[];
}

/**
 * Was das Auslösen aus einer Klassenressource kostet (Kampfrausch, Göttliche Macht fokussieren); `entered`: so viele
 * Punkte, wie Heilung oder temporäre TP eingetippt werden, je Ziel (Handauflegen).
 */
export interface ResourceCost {
  readonly pool: string;
  readonly amount: number | 'entered';
}

/** Was ein Zauber oder Merkmal über seinen Text hinaus tut: ausgelöst (`actions`, `toggles`) und gewährt (`grants`) */
export interface EntryMechanics {
  readonly actions: readonly EntryAction[];
  readonly toggles: readonly EntryToggle[];
  readonly grants: EntryGrants;
  /** Statt der eigenen Anwendungen kostet das Auslösen Punkte aus dieser Ressource. */
  readonly cost?: ResourceCost;
}

export const NO_ENTRY_MECHANICS: EntryMechanics = {
  actions: [],
  toggles: [],
  grants: { spells: [], savingThrows: [] },
};

export function hasEntryMechanics({ actions, toggles, grants }: EntryMechanics): boolean {
  return [actions, toggles, grants.spells, grants.savingThrows, grants.preparedSpells ?? [], grants.skills ?? []].some(
    (entries) => entries.length > 0,
  );
}

/** Die Namen der Zauber, die das Merkmal auf seiner Stufe immer vorbereitet hält */
export function preparedSpellNames(grants: EntryGrants): string[] {
  return (grants.preparedSpells ?? []).flatMap(({ names }) => names);
}
