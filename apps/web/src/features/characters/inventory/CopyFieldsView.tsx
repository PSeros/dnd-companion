'use client';

import { MAX_SPELL_LEVEL } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import type { CopyFields } from './copyFields';
import type { CopyOptions, ScrollSpellOption } from './itemOptions';

const FIELD = 'h-9 rounded-md border bg-background px-2 text-sm text-foreground';

/** Sorte, Zauber der Schriftrolle und gewürfelter Startbestand: beim Hinzufügen und beim Geben durch die SL */
export function CopyFieldsView(props: {
  readonly option: CopyOptions;
  readonly spells: readonly ScrollSpellOption[];
  readonly fields: CopyFields;
  readonly onChange: (fields: CopyFields) => void;
}) {
  const t = useTranslations('characters.inventory.dialog');
  const { option, fields } = props;
  const set = (part: Partial<CopyFields>) => props.onChange({ ...fields, ...part });
  return (
    <>
      {option.variants.length > 0 && (
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          {t('variant')}
          <select value={fields.variant} onChange={(event) => set({ variant: event.target.value })} className={FIELD}>
            {option.variants.map((variant) => (
              <option key={variant} value={variant}>
                {variant}
              </option>
            ))}
          </select>
        </label>
      )}
      {option.spellScroll && <ScrollFields spells={props.spells} fields={fields} onChange={set} />}
      {option.rolledCharges !== null && (
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          {t('rolledCharges', { dice: option.rolledCharges })}
          <Input
            inputMode="numeric"
            value={fields.rolledCharges}
            onChange={(event) => set({ rolledCharges: event.target.value })}
            className="h-9 w-20"
          />
        </label>
      )}
    </>
  );
}

/** Der Zauber nach Grad; der Grad der Rolle ist mindestens der des Zaubers. */
function ScrollFields(props: {
  readonly spells: readonly ScrollSpellOption[];
  readonly fields: CopyFields;
  readonly onChange: (part: Partial<CopyFields>) => void;
}) {
  const t = useTranslations('characters.inventory.dialog');
  const tSpells = useTranslations('characters.spells');
  const { fields } = props;
  const spell = props.spells.find(({ id }) => id === fields.spellId);
  const minimum = spell?.level ?? 0;
  const levels = Array.from({ length: MAX_SPELL_LEVEL - minimum + 1 }, (_, index) => minimum + index);
  return (
    <>
      <label className="flex flex-col gap-1 text-xs text-muted-foreground">
        {t('scrollSpell')}
        <select
          value={fields.spellId}
          onChange={(event) => props.onChange({ spellId: event.target.value, level: '' })}
          className={cn(FIELD, 'max-w-56')}
        >
          <option value="">{t('scrollSpellNone')}</option>
          {props.spells.map((candidate) => (
            <option key={candidate.id} value={candidate.id}>
              {candidate.name} (
              {candidate.level === 0 ? tSpells('cantrips') : tSpells('grade', { level: candidate.level })})
            </option>
          ))}
        </select>
      </label>
      {spell !== undefined && (
        <label className="flex flex-col gap-1 text-xs text-muted-foreground">
          {t('scrollLevel')}
          <select
            value={fields.level === '' ? String(minimum) : fields.level}
            onChange={(event) => props.onChange({ level: event.target.value })}
            className={FIELD}
          >
            {levels.map((level) => (
              <option key={level} value={level}>
                {level === 0 ? tSpells('cantrips') : tSpells('grade', { level })}
              </option>
            ))}
          </select>
        </label>
      )}
    </>
  );
}
