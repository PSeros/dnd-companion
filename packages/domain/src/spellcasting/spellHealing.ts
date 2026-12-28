import type { SpellHealing } from '../sheet/derivedSheet';
import type { CastLevel } from './castEffects';
import type { RollPrompt } from './amountRoll';

export interface HealingCast {
  readonly cast: CastLevel;
  readonly withSlot: boolean;
}

/** Zaubertricks bekommen keinen Bonus. */
export function healingBonusOf(healing: SpellHealing, { cast, withSlot }: HealingCast): number {
  const level = cast.slotLevel ?? cast.spellLevel;
  return level === 0
    ? 0
    : healing.bonuses
        .filter(({ slotOnly }) => slotOnly !== true || withSlot)
        .reduce((sum, { base, perSpellLevel }) => sum + base + perSpellLevel * level, 0);
}

/**
 * Bei halbierten Würfen (Vampirgriff) zählen die Würfel als Schaden: Sie bleiben, und der Bonus kommt erst nach dem
 * Halbieren dazu.
 */
export function withSpellHealing(prompt: RollPrompt, healing: SpellHealing, cast: HealingCast): RollPrompt {
  const bonus = healingBonusOf(healing, cast);
  if (prompt.half) {
    return { ...prompt, bonusAfterHalf: prompt.bonusAfterHalf + bonus };
  }
  const total = { ...prompt, bonus: prompt.bonus + bonus };
  return healing.maximized && prompt.dice !== null
    ? { ...total, dice: null, bonus: total.bonus + highestRoll(prompt.dice) }
    : total;
}

/** „2W8“ → 16 */
function highestRoll(dice: string): number {
  return dice.split('W').reduce((product, part) => product * Number(part), 1);
}
