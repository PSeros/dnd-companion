import {
  ABILITIES,
  type Ability,
  type BuildClass,
  HIT_DICE,
  type HitDie,
  SKILLS,
  SPELLCASTING_PROGRESSIONS,
  type SpellcastingProgression,
} from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { OptionSelect } from '@/components/ui/option-select';
import { ToggleChip } from '../steps/ToggleChip';
import { CustomField, CustomFormFrame } from './CustomField';

export const NEW_CUSTOM_CLASS: BuildClass = {
  name: '',
  hitDie: 8,
  savingThrows: [],
  skillChoice: { count: 2, options: SKILLS },
  spellcasting: null,
};

const SAVING_THROWS = 2;
const SKILL_COUNTS = ['0', '1', '2', '3', '4'] as const;
const NO_SPELLCASTING = 'none';

/** Freier Modus: eine Klasse, die es im Kompendium nicht gibt (z. B. ein Summoner aus dem Netz) */
export function CustomClassForm(props: { readonly entry: BuildClass; readonly onChange: (entry: BuildClass) => void }) {
  const t = useTranslations();
  const { entry } = props;
  const change = (changes: Partial<BuildClass>) => props.onChange({ ...entry, ...changes });
  const toggleSave = (ability: Ability) =>
    change({
      savingThrows: entry.savingThrows.includes(ability)
        ? entry.savingThrows.filter((other) => other !== ability)
        : [...entry.savingThrows, ability],
    });
  return (
    <CustomFormFrame title={t('characters.wizard.custom.class')} hint={t('characters.wizard.custom.classHint')}>
      <div className="grid gap-4 sm:grid-cols-3">
        <CustomField id="custom-class-name" label={t('characters.wizard.custom.className')}>
          <Input
            id="custom-class-name"
            value={entry.name}
            maxLength={80}
            onChange={(event) => change({ name: event.target.value })}
          />
        </CustomField>
        <CustomField id="custom-class-hit-die" label={t('characterClasses.hitDie')}>
          <OptionSelect
            id="custom-class-hit-die"
            name="custom-class-hit-die"
            value={String(entry.hitDie)}
            options={HIT_DICE.map((die) => ({ value: String(die), label: `W${die}` }))}
            onValueChange={(value) => change({ hitDie: Number(value) as HitDie })}
          />
        </CustomField>
        <CustomField id="custom-class-skills" label={t('characters.wizard.custom.skillCount')}>
          <OptionSelect
            id="custom-class-skills"
            name="custom-class-skills"
            value={String(entry.skillChoice.count) as (typeof SKILL_COUNTS)[number]}
            options={SKILL_COUNTS.map((value) => ({ value, label: value }))}
            onValueChange={(value) => change({ skillChoice: { count: Number(value), options: SKILLS } })}
          />
        </CustomField>
      </div>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">{t('characters.wizard.custom.savingThrows')}</legend>
        <div className="flex flex-wrap gap-2">
          {ABILITIES.map((ability) => (
            <ToggleChip
              key={ability}
              label={t(`attributes.${ability}`)}
              checked={entry.savingThrows.includes(ability)}
              disabled={!entry.savingThrows.includes(ability) && entry.savingThrows.length >= SAVING_THROWS}
              onToggle={() => toggleSave(ability)}
            />
          ))}
        </div>
      </fieldset>
      <div className="grid gap-4 sm:grid-cols-2">
        <CustomField id="custom-class-spellcasting" label={t('characterClasses.spellcasting')}>
          <OptionSelect
            id="custom-class-spellcasting"
            name="custom-class-spellcasting"
            value={entry.spellcasting?.ability ?? NO_SPELLCASTING}
            options={[
              { value: NO_SPELLCASTING, label: t('characters.wizard.custom.noSpellcasting') },
              ...ABILITIES.map((ability) => ({ value: ability, label: t(`attributes.${ability}`) })),
            ]}
            onValueChange={(value) =>
              change({
                spellcasting:
                  value === NO_SPELLCASTING
                    ? null
                    : { ability: value as Ability, progression: entry.spellcasting?.progression ?? 'full' },
              })
            }
          />
        </CustomField>
        {entry.spellcasting !== null && (
          <CustomField id="custom-class-progression" label={t('characters.wizard.custom.progression')}>
            <OptionSelect
              id="custom-class-progression"
              name="custom-class-progression"
              value={entry.spellcasting.progression}
              options={SPELLCASTING_PROGRESSIONS.map((value) => ({
                value,
                label: t(`characterClasses.progressions.${value}`),
              }))}
              onValueChange={(value) =>
                change({
                  spellcasting: {
                    ability: entry.spellcasting?.ability ?? 'charisma',
                    progression: value as SpellcastingProgression,
                  },
                })
              }
            />
          </CustomField>
        )}
      </div>
    </CustomFormFrame>
  );
}
