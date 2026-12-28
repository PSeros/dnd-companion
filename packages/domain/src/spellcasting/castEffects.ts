import type { Edition } from '../campaign/edition';
import type {
  ActionDuration,
  ActionTargets,
  ChallengeStep,
  EffectAction,
  EffectVariant,
  EntryMechanics,
  HealAction,
  RemoveConditionsAction,
  SummonAction,
  SummonByChallenge,
  TemporaryHitPointsAmount,
} from '../compendium/entryMechanics';
import type { Monster } from '../compendium/monster';
import type { EffectCondition, EffectDuration, EffectSource, NewEffect } from '../effects/effect';
import type { EffectChange } from '../effects/effectChange';
import type { DerivedSheet } from '../sheet/derivedSheet';

/** Wer wirkt: Die Runden zählen an seinem Zug, seine Konzentration hält die Wirkung. */
export interface EffectCaster {
  readonly id: string;
  readonly name: string;
}

export class InvalidCastTargetsError extends Error {
  constructor() {
    super('Diese Ziele passen nicht zum Zauber.');
    this.name = 'InvalidCastTargetsError';
  }
}

/** Zaubergrad und gewählter Platz; ohne Platz (Ritual, Zaubertrick, Merkmal) ist `slotLevel` null. */
export interface CastLevel {
  readonly spellLevel: number;
  readonly slotLevel: number | null;
}

/** Wie viele Grade der Platz über dem Zaubergrad liegt; ohne Platz keiner */
export function slotsAbove(cast: CastLevel): number {
  return Math.max(0, (cast.slotLevel ?? cast.spellLevel) - cast.spellLevel);
}

/** Die Ziele der ersten Wirkung, die Ziele hat; null, wenn der Eintrag niemanden anvisiert */
export function targetsOf(mechanics: EntryMechanics): ActionTargets | null {
  for (const action of mechanics.actions) {
    if (action.kind !== 'summon') {
      return action.targets;
    }
  }
  return null;
}

export function summonActionOf(mechanics: EntryMechanics): SummonAction | null {
  return mechanics.actions.find((action): action is SummonAction => action.kind === 'summon') ?? null;
}

/** Zauber nennen Kreaturen beim Namen; welche Werte dazu gehören, hängt von der Regelversion ab. */
export function summonCandidates(
  monsters: readonly Monster[],
  input: { readonly names: readonly string[]; readonly edition: Edition },
): readonly Monster[] {
  return input.names.flatMap(
    (name) => monsters.find((monster) => monster.name === name && monster.edition === input.edition) ?? [],
  );
}

/** Wer gerufen werden kann: was die Regel hergibt, dazu die gebundenen Homebrew-Kreaturen */
export function summonCandidatesFor(
  monsters: readonly Monster[],
  input: { readonly action: SummonAction; readonly edition: Edition },
): readonly Monster[] {
  const byRule = candidatesByRule(monsters, input);
  const bound = boundCandidates(monsters, input.action).filter((monster) => !byRule.includes(monster));
  return bound.length === 0 ? byRule : [...byRule, ...bound];
}

export function boundCandidates(monsters: readonly Monster[], action: SummonAction): readonly Monster[] {
  const { bound } = action;
  return bound === undefined ? [] : monsters.filter(({ id }) => bound.includes(id));
}

/** Die genannten Kreaturen oder, nach Herausforderungsgrad, jede passende bis zum höchsten Grad */
function candidatesByRule(
  monsters: readonly Monster[],
  input: { readonly action: SummonAction; readonly edition: Edition },
): readonly Monster[] {
  const { byChallenge } = input.action;
  if (byChallenge === undefined) {
    return summonCandidates(monsters, { names: input.action.creatures, edition: input.edition });
  }
  const ceiling = highestChallenge(byChallenge);
  return monsters.filter(
    (monster) =>
      monster.edition === input.edition &&
      monster.scaling === undefined &&
      byChallenge.types.includes(monster.type) &&
      monster.challengeRating <= ceiling,
  );
}

function highestChallenge({ options, higherSlots }: SummonByChallenge): number {
  const bonus = Math.max(0, ...higherSlots.map(({ challengeBonus }) => challengeBonus));
  return Math.max(...options.map(({ maxChallenge }) => maxChallenge)) + bonus;
}

/** Ohne Platz (Ritual, Zaubertrick) bleibt es bei der Grundzahl; „Selbst“ erreicht immer nur einen. */
export function maximumTargets(targets: ActionTargets, cast: CastLevel): number {
  return targets.self === true ? 1 : targets.allies + targets.perSlotAbove * slotsAbove(cast);
}

export interface EffectContext {
  readonly name: string;
  readonly source: EffectSource;
  readonly caster: EffectCaster;
  readonly level: CastLevel;
  /** Name der gewählten Variante; null, wenn die Wirkung keine hat */
  readonly variant: string | null;
}

/** Die Wirkung, wie sie auf jedem Ziel liegt; jedes bekommt eine eigene Kopie und kann sie allein beenden. */
export function effectOfAction(action: EffectAction, context: EffectContext): NewEffect {
  const { source, caster } = context;
  const variant = chosenVariant(action, context.variant);
  return {
    name: variant === null ? context.name : `${context.name} (${variant.name})`,
    source,
    ...(action.condition === undefined ? {} : { condition: action.condition }),
    changes: [...changesAt(action, context.level), ...(variant?.changes ?? [])],
    duration: durationOf(action.duration, caster.id),
    ...(action.duration.concentration ? { concentrationOf: caster.id } : {}),
    casterName: caster.name,
    ...(action.duration.whileTemporaryHitPoints === true ? { endsWithTemporaryHitPoints: true } : {}),
  };
}

function chosenVariant(action: EffectAction, name: string | null): EffectVariant | null {
  const variants = action.variants ?? [];
  if (variants.length === 0) {
    return null;
  }
  const variant = variants.find((candidate) => candidate.name === name);
  if (variant === undefined) {
    throw new InvalidCastTargetsError();
  }
  return variant;
}

/** Der höchste erreichte Grad ersetzt die festen Änderungen. */
function changesAt(action: EffectAction, cast: CastLevel): readonly EffectChange[] {
  const slotLevel = cast.slotLevel ?? cast.spellLevel;
  const reached = (action.higherSlots ?? [])
    .filter(({ minSlot }) => minSlot <= slotLevel)
    .toSorted((first, second) => second.minSlot - first.minSlot);
  return reached[0]?.changes ?? action.changes;
}

/** Der Zug des Wirkenden taktet die Runden: Gewirkt in seinem Zug, endet die Wirkung genau n Züge später. */
function durationOf(duration: ActionDuration, casterId: string): EffectDuration {
  if (duration.rounds !== null) {
    return {
      kind: 'rounds',
      remaining: duration.rounds,
      total: duration.rounds,
      tickOn: 'startOfTurn',
      anchorId: casterId,
    };
  }
  return duration.endsOnRest === undefined
    ? { kind: 'untilRemoved' }
    : { kind: 'untilRest', rest: duration.endsOnRest };
}

/**
 * Stufe × `perLevel` plus Modifikator plus fester Grundbetrag samt Zuwachs je Grad; negative Modifikatoren können nur
 * auf 0 drücken.
 */
export function temporaryHitPointsAmount(
  amount: TemporaryHitPointsAmount,
  context: { readonly sheet: Pick<DerivedSheet, 'level' | 'abilities'>; readonly level: CastLevel },
): number {
  const { sheet, level } = context;
  const modifier = amount.ability === null ? 0 : sheet.abilities[amount.ability].modifier;
  const fixed = (amount.base ?? 0) + (amount.perSlotAbove ?? 0) * slotsAbove(level);
  return Math.max(0, amount.perLevel * sheet.level + modifier + fixed);
}

/** Der vorbelegte Betrag einer festen Heilung; null, wenn er am Tisch gewürfelt wird */
export function fixedHealing(heal: HealAction, cast: CastLevel): number | null {
  return heal.amount === 'entered' ? null : heal.amount + (heal.perSlotAbove ?? 0) * slotsAbove(cast);
}

/** So viel vom Vorrat bekommt dieses Ziel. */
export interface HealingShare {
  readonly targetId: string;
  readonly amount: number;
}

/** Jedes Ziel bekommt genau einen Anteil, zusammen höchstens den Vorrat. */
export function assertHealingShares(
  shares: readonly HealingShare[],
  limits: { readonly targetIds: readonly string[]; readonly total: number },
): void {
  const targets = new Set(shares.map(({ targetId }) => targetId));
  const spent = shares.reduce((sum, { amount }) => sum + amount, 0);
  const complete = shares.length === limits.targetIds.length && limits.targetIds.every((id) => targets.has(id));
  if (!complete || spent > limits.total) {
    throw new InvalidCastTargetsError();
  }
}

/** Die gewählte Kreatur, soweit sie für die Anzahl zählt */
export type SummonChoice = Pick<Monster, 'id' | 'challengeRating'>;

/**
 * Wie viele Wesen der Platz erlaubt. Nach Herausforderungsgrad hängt das an der Kreatur: die beste Möglichkeit, deren
 * HG sie erreicht (ein Wolf mit HG ¼ kommt zu acht); ohne gewählte Kreatur die größte Zahl überhaupt, ohne passende 0. Gebundene kommen immer mindestens einmal.
 */
export function summonMaximum(
  summon: SummonAction,
  input: { readonly cast: CastLevel; readonly creature: SummonChoice | null },
): number {
  const { byChallenge } = summon;
  if (byChallenge === undefined) {
    return summon.count + (summon.perSlotAbove ?? 0) * slotsAbove(input.cast);
  }
  const step = stepAt(byChallenge, input.cast);
  const counts = byChallenge.options
    .filter(
      ({ maxChallenge }) =>
        input.creature === null || input.creature.challengeRating <= maxChallenge + step.challengeBonus,
    )
    .map(({ count }) => count * step.factor);
  const isBound = input.creature !== null && summon.bound?.includes(input.creature.id) === true;
  return Math.max(isBound ? 1 : 0, ...counts);
}

const NO_STEP = { factor: 1, challengeBonus: 0 } as const;

function stepAt({ higherSlots }: SummonByChallenge, cast: CastLevel): Omit<ChallengeStep, 'minSlot'> {
  const slot = cast.slotLevel ?? cast.spellLevel;
  return higherSlots.filter(({ minSlot }) => minSlot <= slot).toSorted((a, b) => b.minSlot - a.minSlot)[0] ?? NO_STEP;
}

/** Was endet: alle genannten Zustände oder nur der gewählte, der dann zur Liste gehören muss */
export function conditionsToRemove(
  action: RemoveConditionsAction,
  chosen: EffectCondition | null,
): readonly EffectCondition[] {
  if (action.pick === 'all') {
    return action.conditions;
  }
  if (chosen === null || !action.conditions.includes(chosen)) {
    throw new InvalidCastTargetsError();
  }
  return [chosen];
}

export function assertCastTargets(
  targetIds: readonly string[],
  limits: { readonly maximum: number; readonly allowed: readonly string[] },
): void {
  const unique = new Set(targetIds);
  const valid =
    unique.size === targetIds.length &&
    targetIds.length <= limits.maximum &&
    targetIds.every((id) => limits.allowed.includes(id));
  if (!valid) {
    throw new InvalidCastTargetsError();
  }
}
