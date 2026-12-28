import {
  type AmountRoll,
  type DerivedSheet,
  type EntryMechanics,
  type HealAction,
  type HealingCast,
  rollPromptOf,
  type SpellHealing,
  withSpellHealing,
} from '@dnd/domain';
import { castLevelOf, type CastOption } from './castOptions';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Was zu würfeln ist, samt dem Modifikator dessen, der wirkt; null, wenn keiner feststeht */
export interface DialogRoll {
  readonly roll: AmountRoll;
  readonly modifier: number | null;
  /** Nur bei Heilzaubern: was Merkmale des Wirkenden dazugeben */
  readonly spellHealing?: SpellHealing;
}

/** Was der Dialog vom Bogen braucht */
export type DialogSheet = Pick<DerivedSheet, 'level' | 'abilities' | 'spellcasting' | 'spellHealing'>;

/** `prefill` null heißt, der Betrag wird am Tisch gewürfelt und eingetippt. */
export interface DialogHealing {
  readonly prefill: number | null;
  readonly perSlotAbove: number;
  readonly roll?: DialogRoll;
  /** Für den festen Betrag; beim Wurf steht es an `roll`. */
  readonly spellHealing?: SpellHealing;
  /** So viele TP teilt der Wirkende unter den Zielen auf; ohne bekommt jedes denselben Betrag. */
  readonly sharedTotal?: number;
}

interface RollContext {
  readonly sheet: DialogSheet;
  readonly className?: string;
}

/** Heilboni gelten nur für Zauber, nicht für Merkmale und Tränke. */
interface HealingContext extends RollContext {
  readonly isSpell: boolean;
}

export function healingOf(mechanics: EntryMechanics, context: HealingContext): DialogHealing | null {
  const heal = mechanics.actions.find((action) => action.kind === 'heal');
  if (heal === undefined) {
    return null;
  }
  const bonus = spellHealingFor(heal, context);
  return {
    prefill: heal.amount === 'entered' ? null : heal.amount,
    perSlotAbove: heal.perSlotAbove ?? 0,
    ...(heal.shared === undefined ? {} : { sharedTotal: heal.shared.total }),
    ...(heal.roll === undefined ? bonus : { roll: { ...dialogRollOf(heal.roll, context), ...bonus } }),
  };
}

function spellHealingFor(
  heal: HealAction,
  { isSpell, sheet }: HealingContext,
): { readonly spellHealing?: SpellHealing } {
  return isSpell && heal.withoutBonus !== true ? { spellHealing: sheet.spellHealing } : {};
}

/** Nur Zauberplätze haben Vorrat und Grad; ein Talent wirkt ohne Grad, ein Gegenstand ohne Vorrat. */
export function healingCastOf(level: number, option: CastOption | undefined): HealingCast {
  return {
    cast: castLevelOf(level, option),
    withSlot: option !== undefined && option.poolId !== null && option.slotLevel !== null,
  };
}

export function temporaryHitPointsRollOf(
  mechanics: EntryMechanics,
  context: RollContext,
): { readonly temporaryHitPointsRoll?: DialogRoll } {
  const roll = mechanics.actions.find((action) => action.kind === 'temporaryHitPoints')?.roll;
  return roll === undefined ? {} : { temporaryHitPointsRoll: dialogRollOf(roll, context) };
}

function dialogRollOf(roll: AmountRoll, { sheet, className }: RollContext): DialogRoll {
  const casting = sheet.spellcasting.find((value) => value.className === className) ?? sheet.spellcasting[0];
  const ability = roll.ability === 'spellcasting' ? casting?.ability : roll.ability;
  return { roll, modifier: ability === undefined ? null : sheet.abilities[ability].modifier };
}

/** „3W8 + 4“ für den gewählten Platz */
export function rollText(
  { roll, modifier, spellHealing }: DialogRoll,
  context: { readonly level: number; readonly option: CastOption | undefined; readonly t: Translate },
): string {
  const { t } = context;
  const cast = healingCastOf(context.level, context.option);
  const plain = rollPromptOf(roll, { cast: cast.cast, modifier });
  const prompt = spellHealing === undefined ? plain : withSpellHealing(plain, spellHealing, cast);
  const { dice, bonus } = prompt;
  const number = dice === null ? String(bonus) : signedPart(bonus);
  const text = `${dice ?? ''}${number}${prompt.openModifier ? ` + ${t('characters.spells.openModifier')}` : ''}`;
  return prompt.half ? `${t('characters.spells.halfOf', { roll: text })}${signedPart(prompt.bonusAfterHalf)}` : text;
}

function signedPart(bonus: number): string {
  if (bonus === 0) {
    return '';
  }
  return bonus > 0 ? ` + ${bonus}` : ` − ${-bonus}`;
}
