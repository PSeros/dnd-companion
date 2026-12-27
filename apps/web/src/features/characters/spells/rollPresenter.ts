import { type AmountRoll, type DerivedSheet, type EntryMechanics, rollPromptOf } from '@dnd/domain';
import { castLevelOf, type CastOption } from './castOptions';

type Translate = (key: string, values?: Record<string, string | number>) => string;

/** Was zu würfeln ist, samt dem Modifikator dessen, der wirkt; null, wenn keiner feststeht */
export interface DialogRoll {
  readonly roll: AmountRoll;
  readonly modifier: number | null;
}

/** Was der Dialog vom Bogen braucht */
export type DialogSheet = Pick<DerivedSheet, 'level' | 'abilities' | 'spellcasting'>;

/** `prefill` null heißt, der Betrag wird am Tisch gewürfelt und eingetippt. */
export interface DialogHealing {
  readonly prefill: number | null;
  readonly perSlotAbove: number;
  readonly roll?: DialogRoll;
}

interface RollContext {
  readonly sheet: DialogSheet;
  readonly className?: string;
}

export function healingOf(mechanics: EntryMechanics, context: RollContext): DialogHealing | null {
  const heal = mechanics.actions.find((action) => action.kind === 'heal');
  return heal === undefined
    ? null
    : {
        prefill: heal.amount === 'entered' ? null : heal.amount,
        perSlotAbove: heal.perSlotAbove ?? 0,
        ...(heal.roll === undefined ? {} : { roll: dialogRollOf(heal.roll, context) }),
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
  { roll, modifier }: DialogRoll,
  context: { readonly level: number; readonly option: CastOption | undefined; readonly t: Translate },
): string {
  const { t } = context;
  const prompt = rollPromptOf(roll, { cast: castLevelOf(context.level, context.option), modifier });
  const { dice, bonus } = prompt;
  const number = dice === null ? String(bonus) : signedPart(bonus);
  const text = `${dice ?? ''}${number}${prompt.openModifier ? ` + ${t('characters.spells.openModifier')}` : ''}`;
  return prompt.half ? t('characters.spells.halfOf', { roll: text }) : text;
}

function signedPart(bonus: number): string {
  if (bonus === 0) {
    return '';
  }
  return bonus > 0 ? ` + ${bonus}` : ` − ${-bonus}`;
}
