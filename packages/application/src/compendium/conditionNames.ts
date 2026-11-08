import type { ConditionKey, ConditionRule, Edition, EffectCondition } from '@dnd/domain';

export type ConditionNameOf = (condition: EffectCondition) => string;
export type ConditionKeyOf = (name: string) => ConditionKey | null;

/** Zustände von Helden heißen in Tabelle und Verlauf wie die der Gegner: nach dem Regeltext ihrer Regelversion. */
export function conditionNamesOf(rules: readonly ConditionRule[], edition: Edition): ConditionNameOf {
  return (condition) => rules.find((rule) => rule.key === condition && rule.edition === edition)?.name ?? condition;
}

/** Gegner tragen nur den Namen; ein Name ohne Regeltext dieser Regelversion hat keine Art. */
export function conditionKeysOf(rules: readonly ConditionRule[], edition: Edition): ConditionKeyOf {
  return (name) => rules.find((rule) => rule.edition === edition && rule.name === name)?.key ?? null;
}
