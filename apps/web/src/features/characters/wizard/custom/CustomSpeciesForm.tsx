import { ABILITIES, type Ability, type BuildSpecies, type CreatureSize } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { OptionSelect } from '@/components/ui/option-select';
import { CustomField, CustomFormFrame } from './CustomField';

export const NEW_CUSTOM_SPECIES: BuildSpecies = { name: '', sizes: ['medium'], speed: 9, abilityScoreIncrease: null };

const SIZE_CHOICES = ['medium', 'small', 'both'] as const;
const INCREASES = ['0', '1', '2'] as const;

/** Freier Modus: ein Volk, das es im Kompendium nicht gibt (z. B. eure Fee) */
export function CustomSpeciesForm(props: {
  readonly entry: BuildSpecies;
  readonly onChange: (entry: BuildSpecies) => void;
}) {
  const t = useTranslations();
  const { entry } = props;
  const change = (changes: Partial<BuildSpecies>) => props.onChange({ ...entry, ...changes });
  const sizeChoice = entry.sizes.length > 1 ? 'both' : (entry.sizes[0] ?? 'medium');
  const increase = (ability: Ability, amount: number) => {
    const fixed = { ...entry.abilityScoreIncrease?.fixed, [ability]: amount };
    const any = ABILITIES.some((other) => (fixed[other] ?? 0) > 0);
    change({ abilityScoreIncrease: any ? { fixed, choice: null } : null });
  };
  return (
    <CustomFormFrame title={t('characters.wizard.custom.species')} hint={t('characters.wizard.custom.speciesHint')}>
      <div className="grid gap-4 sm:grid-cols-3">
        <CustomField id="custom-species-name" label={t('characters.wizard.custom.speciesName')}>
          <Input
            id="custom-species-name"
            value={entry.name}
            maxLength={80}
            onChange={(event) => change({ name: event.target.value })}
          />
        </CustomField>
        <CustomField id="custom-species-size" label={t('species.size')}>
          <OptionSelect
            id="custom-species-size"
            name="custom-species-size"
            value={sizeChoice}
            options={SIZE_CHOICES.map((value) => ({ value, label: t(`characters.wizard.custom.sizes.${value}`) }))}
            onValueChange={(value) =>
              change({ sizes: value === 'both' ? ['medium', 'small'] : [value as CreatureSize] })
            }
          />
        </CustomField>
        <CustomField id="custom-species-speed" label={t('characters.wizard.custom.speed')}>
          <Input
            id="custom-species-speed"
            type="number"
            min={1.5}
            max={60}
            step={1.5}
            value={entry.speed ?? 9}
            onChange={(event) => change({ speed: Number(event.target.value) || 9 })}
          />
        </CustomField>
      </div>
      <fieldset className="space-y-2">
        <legend className="text-sm font-medium">{t('species.abilityScoreIncrease')}</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {ABILITIES.map((ability) => (
            <label
              key={ability}
              className="flex items-center justify-between gap-2 rounded-lg border px-3 py-1.5 text-sm"
            >
              {t(`attributes.${ability}`)}
              <OptionSelect
                name={`custom-increase-${ability}`}
                size="sm"
                ariaLabel={t('characters.wizard.custom.increaseOf', { ability: t(`attributes.${ability}`) })}
                value={String(entry.abilityScoreIncrease?.fixed[ability] ?? 0) as (typeof INCREASES)[number]}
                options={INCREASES.map((value) => ({ value, label: value === '0' ? '–' : `+${value}` }))}
                onValueChange={(value) => increase(ability, Number(value))}
              />
            </label>
          ))}
        </div>
      </fieldset>
    </CustomFormFrame>
  );
}
