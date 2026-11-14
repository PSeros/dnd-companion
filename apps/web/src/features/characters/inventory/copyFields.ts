import type { CopyChoice } from '@dnd/application';
import type { CopyOptions, ScrollSpellOption } from './itemOptions';

/** Was je Exemplar gewählt wird, solange es noch Text in den Feldern ist */
export interface CopyFields {
  readonly variant: string;
  readonly spellId: string;
  readonly level: string;
  readonly rolledCharges: string;
}

export function initialCopy(option: CopyOptions): CopyFields {
  return { variant: option.variants[0] ?? '', spellId: '', level: '', rolledCharges: '' };
}

/** null: Für dieses Exemplar ist nichts zu wählen. Ohne Wurf beginnt ein gewürfelter Bestand voll. */
export function copyChoiceOf(
  fields: CopyFields,
  context: { readonly option: CopyOptions; readonly spells: readonly ScrollSpellOption[] },
): CopyChoice | null {
  const { option } = context;
  const spell = context.spells.find(({ id }) => id === fields.spellId);
  const rolled = Number(fields.rolledCharges);
  const choice: CopyChoice = {
    ...(option.variants.length === 0 ? {} : { variant: fields.variant }),
    ...(option.spellScroll && spell !== undefined
      ? { scroll: { spellId: spell.id, level: fields.level === '' ? spell.level : Number(fields.level) } }
      : {}),
    ...(option.rolledCharges === null || fields.rolledCharges.trim() === '' || !Number.isInteger(rolled)
      ? {}
      : { rolledCharges: rolled }),
  };
  return Object.keys(choice).length === 0 ? null : choice;
}
