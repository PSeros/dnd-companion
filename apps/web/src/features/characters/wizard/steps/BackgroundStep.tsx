import type { Ability, Background, BuildBackground } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { OptionSelect } from '@/components/ui/option-select';
import { abilitiesText, skillsText } from '../../../compendium/presenters/characterOptionLabels';
import { ChoiceCard, ChoiceGrid } from '../ChoiceCard';
import { CustomBackgroundForm, NEW_CUSTOM_BACKGROUND } from '../custom/CustomBackgroundForm';
import { withBackground, withBackgroundIncreases, withCustomBackground, type WizardDraft } from '../wizardDraft';
import type { StepProps } from './stepProps';

export function BackgroundStep({ draft, options, resolved, onChange }: StepProps) {
  const t = useTranslations();
  const choice = draft.build.background;
  const choose = (background: WizardDraft['build']['background'] & object, entry: BuildBackground) =>
    onChange(withBackground(draft, background, entry.skillProficiencies));
  return (
    <div className="space-y-8">
      <ChoiceGrid label={t('characters.wizard.steps.background')}>
        {options.catalog.backgrounds.map((entry) => (
          <ChoiceCard
            key={entry.id}
            title={entry.name}
            selected={choice?.source === 'compendium' && choice.id === entry.id}
            onSelect={() => choose({ source: 'compendium', id: entry.id, name: entry.name }, entry)}
          >
            {backgroundDetails(entry, t)}
          </ChoiceCard>
        ))}
        <ChoiceCard
          custom
          title={t('characters.wizard.custom.background')}
          selected={choice?.source === 'custom'}
          onSelect={() => choose({ source: 'custom', entry: NEW_CUSTOM_BACKGROUND }, NEW_CUSTOM_BACKGROUND)}
        >
          {t('characters.wizard.custom.hint')}
        </ChoiceCard>
      </ChoiceGrid>
      {choice?.source === 'custom' && (
        <CustomBackgroundForm
          entry={choice.entry}
          edition={draft.edition}
          onChange={(entry) => onChange(withCustomBackground(draft, entry))}
        />
      )}
      {resolved.background !== null && resolved.background.abilityScores.length > 0 && (
        <BackgroundIncreases abilities={resolved.background.abilityScores} draft={draft} onChange={onChange} />
      )}
    </div>
  );
}

const PATTERNS = ['twoAndOne', 'threeOnes'] as const;
type Pattern = (typeof PATTERNS)[number];

/** 2024: eines der drei Attribute +2 und ein anderes +1 oder alle drei +1 */
function BackgroundIncreases(props: {
  readonly abilities: readonly Ability[];
  readonly draft: WizardDraft;
  readonly onChange: (draft: WizardDraft) => void;
}) {
  const t = useTranslations();
  const { abilities, draft } = props;
  const increases = draft.build.backgroundIncreases;
  const pattern: Pattern = abilities.every((ability) => increases[ability] === 1) ? 'threeOnes' : 'twoAndOne';
  const plusTwo = abilities.find((ability) => increases[ability] === 2);
  const plusOne = pattern === 'twoAndOne' ? abilities.find((ability) => increases[ability] === 1) : undefined;
  const set = (changes: Partial<Record<Ability, number>>) => props.onChange(withBackgroundIncreases(draft, changes));
  const assign = (two: Ability | undefined, one: Ability | undefined) =>
    set({ ...(two === undefined ? {} : { [two]: 2 }), ...(one === undefined || one === two ? {} : { [one]: 1 }) });
  const abilityOptions = abilities.map((ability) => ({ value: ability, label: t(`attributes.${ability}`) }));
  return (
    <fieldset className="space-y-4 rounded-xl border bg-card p-5">
      <legend className="sr-only">{t('backgrounds.abilityScores')}</legend>
      <p className="text-sm text-muted-foreground">{t('characters.wizard.backgroundIncreases')}</p>
      <div className="flex flex-wrap gap-2">
        {PATTERNS.map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={pattern === value}
            onClick={() =>
              value === 'threeOnes' ? set(Object.fromEntries(abilities.map((ability) => [ability, 1]))) : set({})
            }
            className="rounded-lg border px-3 py-1.5 text-sm aria-pressed:border-primary aria-pressed:bg-secondary aria-pressed:text-secondary-foreground"
          >
            {t(`characters.wizard.patterns.${value}`)}
          </button>
        ))}
      </div>
      {pattern === 'twoAndOne' && (
        <div className="grid max-w-md gap-3 sm:grid-cols-2">
          <IncreaseSelect
            id="plus-two"
            label="+2"
            value={plusTwo}
            options={abilityOptions}
            onChange={(two) => assign(two, plusOne)}
          />
          <IncreaseSelect
            id="plus-one"
            label="+1"
            value={plusOne}
            options={abilityOptions}
            onChange={(one) => assign(plusTwo, one)}
          />
        </div>
      )}
    </fieldset>
  );
}

const UNSET = '';

function IncreaseSelect(props: {
  readonly id: string;
  readonly label: string;
  readonly value: Ability | undefined;
  readonly options: readonly { readonly value: Ability; readonly label: string }[];
  readonly onChange: (ability: Ability | undefined) => void;
}) {
  const t = useTranslations('characters.wizard');
  return (
    <div className="space-y-1.5">
      <label htmlFor={props.id} className="text-sm font-medium">
        {props.label}
      </label>
      <OptionSelect<Ability | typeof UNSET>
        id={props.id}
        name={props.id}
        value={props.value ?? UNSET}
        options={[{ value: UNSET, label: t('choose') }, ...props.options]}
        onValueChange={(value) => props.onChange(value === UNSET ? undefined : value)}
      />
    </div>
  );
}

function backgroundDetails(entry: Background, t: ReturnType<typeof useTranslations>): string {
  const abilities = entry.abilityScores.length === 0 ? [] : [abilitiesText(entry.abilityScores, t)];
  return [skillsText(entry.skillProficiencies, t), ...abilities, ...(entry.feat === null ? [] : [entry.feat])].join(
    ' · ',
  );
}
