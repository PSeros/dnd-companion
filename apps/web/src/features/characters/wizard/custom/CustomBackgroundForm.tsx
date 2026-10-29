import { ABILITIES, type Ability, type BuildBackground, type Edition, type Skill, SKILLS } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { ToggleChip } from '../steps/ToggleChip';
import { CustomField, CustomFormFrame } from './CustomField';

export const NEW_CUSTOM_BACKGROUND: BuildBackground = {
  name: '',
  skillProficiencies: [],
  abilityScores: [],
  feat: null,
};

const SKILL_LIMIT = 2;
const ABILITY_LIMIT = 3;

/** Freier Modus: ein eigener Hintergrund; nach den Regeln von 2024 mit drei Attributen und Herkunftstalent */
export function CustomBackgroundForm(props: {
  readonly entry: BuildBackground;
  readonly edition: Edition;
  readonly onChange: (entry: BuildBackground) => void;
}) {
  const t = useTranslations();
  const { entry } = props;
  const change = (changes: Partial<BuildBackground>) => props.onChange({ ...entry, ...changes });
  return (
    <CustomFormFrame
      title={t('characters.wizard.custom.background')}
      hint={t('characters.wizard.custom.backgroundHint')}
    >
      <CustomField id="custom-background-name" label={t('characters.wizard.custom.backgroundName')}>
        <Input
          id="custom-background-name"
          value={entry.name}
          maxLength={80}
          onChange={(event) => change({ name: event.target.value })}
        />
      </CustomField>
      <Toggles<Skill>
        legend={t('backgrounds.skills')}
        values={SKILLS}
        chosen={entry.skillProficiencies}
        limit={SKILL_LIMIT}
        labelOf={(skill) => t(`skills.${skill}`)}
        onChange={(skillProficiencies) => change({ skillProficiencies })}
      />
      {props.edition === '2024' && (
        <>
          <Toggles<Ability>
            legend={t('backgrounds.abilityScores')}
            values={ABILITIES}
            chosen={entry.abilityScores}
            limit={ABILITY_LIMIT}
            labelOf={(ability) => t(`attributes.${ability}`)}
            onChange={(abilityScores) => change({ abilityScores })}
          />
          <CustomField id="custom-background-feat" label={t('backgrounds.feat')}>
            <Input
              id="custom-background-feat"
              value={entry.feat ?? ''}
              maxLength={200}
              onChange={(event) => change({ feat: event.target.value.trim() === '' ? null : event.target.value })}
            />
          </CustomField>
        </>
      )}
    </CustomFormFrame>
  );
}

function Toggles<T extends string>(props: {
  readonly legend: string;
  readonly values: readonly T[];
  readonly chosen: readonly T[];
  readonly limit: number;
  readonly labelOf: (value: T) => string;
  readonly onChange: (chosen: readonly T[]) => void;
}) {
  const { chosen } = props;
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium">{props.legend}</legend>
      <div className="flex flex-wrap gap-2">
        {props.values.map((value) => (
          <ToggleChip
            key={value}
            label={props.labelOf(value)}
            checked={chosen.includes(value)}
            disabled={!chosen.includes(value) && chosen.length >= props.limit}
            onToggle={() =>
              props.onChange(chosen.includes(value) ? chosen.filter((other) => other !== value) : [...chosen, value])
            }
          />
        ))}
      </div>
    </fieldset>
  );
}
