import type { AmountRoll } from '../compendium/entryMechanics';
import { type CastLevel, slotsAbove } from './castEffects';

const DICE = /^(\d{1,2})W(\d{1,3})$/;
const MAX_BONUS = 1000;

/** Was am Tisch zu würfeln ist, mit allen bekannten Zahlen */
export interface RollPrompt {
  /** null bei reinen Zahlen */
  readonly dice: string | null;
  readonly bonus: number;
  /** Der Modifikator zählt, steht aber nicht fest (ein Zauber ohne zaubernde Klasse). */
  readonly openModifier: boolean;
  readonly half: boolean;
  /** Kommt erst nach dem Halbieren dazu; ohne `half` immer 0 */
  readonly bonusAfterHalf: number;
}

/** `modifier`: der Attributsmodifikator zu `roll.ability`; null, wenn es keinen gibt */
export function rollPromptOf(
  roll: AmountRoll,
  context: { readonly cast: CastLevel; readonly modifier: number | null },
): RollPrompt {
  const above = slotsAbove(context.cast);
  const usesModifier = roll.ability !== undefined;
  return {
    dice: roll.dice === undefined ? null : withMoreDice(roll.dice, (roll.dicePerSlotAbove ?? 0) * above),
    bonus: (roll.bonus ?? 0) + (roll.bonusPerSlotAbove ?? 0) * above + (usesModifier ? (context.modifier ?? 0) : 0),
    openModifier: usesModifier && context.modifier === null,
    half: roll.half === true,
    bonusAfterHalf: 0,
  };
}

/** Setzt ein, was mit der Klassenstufe wächst: Danach stehen nur noch feste Würfel und Zahlen da. */
export function rollAtLevel(roll: AmountRoll, level: number): AmountRoll {
  const { diceByLevel = [], perLevel = 0, ...rest } = roll;
  const dice = diceByLevel.findLast(([fromLevel]) => level >= fromLevel)?.[1];
  return {
    ...rest,
    ...(dice === undefined ? {} : { dice }),
    ...(perLevel === 0 ? {} : { bonus: (roll.bonus ?? 0) + perLevel * level }),
  };
}

/** Für Eigenes: Würfel wie 1W8 und ganze Zahlen in vernünftigen Grenzen */
export function isAmountRoll(roll: AmountRoll): boolean {
  const dice = [...(roll.dice === undefined ? [] : [roll.dice]), ...(roll.diceByLevel ?? []).map(([, text]) => text)];
  const numbers = [roll.bonus, roll.perLevel, roll.dicePerSlotAbove, roll.bonusPerSlotAbove];
  return (
    dice.every((text) => DICE.test(text)) &&
    numbers.every((value) => value === undefined || (Number.isInteger(value) && Math.abs(value) <= MAX_BONUS))
  );
}

/** „1W8“ + 2 → „3W8“ */
function withMoreDice(dice: string, more: number): string {
  const [, count, die] = DICE.exec(dice) ?? [];
  return count === undefined || die === undefined ? dice : `${Number(count) + more}W${die}`;
}
