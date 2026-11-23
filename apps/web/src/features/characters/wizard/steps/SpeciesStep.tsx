import {
  ABILITIES,
  type Ability,
  type BuildSpecies,
  fixedSpeciesIncrease,
  type Species,
  speciesChoice,
  speciesIncreasesAsGiven,
} from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { OptionSelect } from '@/components/ui/option-select';
import { abilityIncreaseText, sizesText, speedText } from '../../../compendium/presenters/characterOptionLabels';
import { ChoiceCard, ChoiceGrid } from '../ChoiceCard';
import { CustomSpeciesForm, NEW_CUSTOM_SPECIES } from '../custom/CustomSpeciesForm';
import {
  moveIncrease,
  withReassignedSpeciesIncreases,
  withSpecies,
  withSpeciesIncreases,
  withSubspecies,
} from '../wizardDraft';
import { ToggleChip } from './ToggleChip';
import type { StepProps } from './stepProps';

export function SpeciesStep({ draft, options, resolved, onChange }: StepProps) {
  const t = useTranslations();
  const { species, subspecies } = draft.build;
  const mainSpecies = options.catalog.species.filter((entry) => entry.parent === null);
  return (
    <div className="space-y-8">
      <ChoiceGrid label={t('characters.wizard.steps.species')}>
        {mainSpecies.map((entry) => (
          <ChoiceCard
            key={entry.id}
            title={entry.name}
            selected={species?.source === 'compendium' && species.id === entry.id}
            onSelect={() => onChange(withSpecies(draft, { source: 'compendium', id: entry.id, name: entry.name }))}
          >
            {speciesDetails(entry, t)}
          </ChoiceCard>
        ))}
        <ChoiceCard
          custom
          title={t('characters.wizard.custom.species')}
          selected={species?.source === 'custom'}
          onSelect={() => onChange(withSpecies(draft, { source: 'custom', entry: NEW_CUSTOM_SPECIES }))}
        >
          {t('characters.wizard.custom.hint')}
        </ChoiceCard>
      </ChoiceGrid>
      {species?.source === 'custom' && (
        <CustomSpeciesForm
          entry={species.entry}
          onChange={(entry) => onChange(withSpecies(draft, { source: 'custom', entry }))}
        />
      )}
      {resolved.subspeciesOptions.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{t('characters.wizard.subspecies')}</h2>
          <ChoiceGrid label={t('characters.wizard.subspecies')}>
            {resolved.subspeciesOptions.map((entry) => (
              <ChoiceCard
                key={entry.id}
                title={entry.name}
                selected={subspecies?.id === entry.id}
                onSelect={() => onChange(withSubspecies(draft, { id: entry.id, name: entry.name }))}
              >
                {speciesDetails(entry, t)}
              </ChoiceCard>
            ))}
          </ChoiceGrid>
        </section>
      )}
      <IncreaseReassignment {...{ draft, options, resolved, onChange }} />
      <SpeciesIncreaseChoice {...{ draft, options, resolved, onChange }} />
    </div>
  );
}

type IncreaseProps = Pick<StepProps, 'draft' | 'resolved' | 'onChange'>;

/**
 * Optionale Regel „Herkunft anpassen“: dieselben Beträge auf selbst gewählten Attributen. Bei eigenen Völkern legt
 * man die Erhöhungen ohnehin selbst fest, und wo jedes Attribut schon eine hat (Mensch), gibt es nichts zu verschieben.
 */
function IncreaseReassignment({ draft, resolved, onChange }: IncreaseProps) {
  const t = useTranslations();
  const given = speciesIncreasesAsGiven(resolved);
  const givenCount = ABILITIES.filter((ability) => (given[ability] ?? 0) > 0).length;
  if (draft.build.species?.source !== 'compendium' || givenCount === 0 || givenCount === ABILITIES.length) {
    return null;
  }
  const reassigned = draft.build.reassignedSpeciesIncreases;
  const current = reassigned ?? given;
  const slots = ABILITIES.filter((ability) => (current[ability] ?? 0) > 0).sort(
    (a, b) => (current[b] ?? 0) - (current[a] ?? 0),
  );
  const abilityOptions = ABILITIES.map((ability) => ({ value: ability, label: t(`attributes.${ability}`) }));
  return (
    <section className="space-y-4 rounded-xl border bg-card p-5">
      <label className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={reassigned !== null}
          onChange={(event) => onChange(withReassignedSpeciesIncreases(draft, event.target.checked ? given : null))}
          className="mt-1 size-4 accent-primary"
        />
        <span>
          <span className="font-medium">{t('characters.wizard.reassign.toggle')}</span>
          <span className="block text-sm text-muted-foreground">{t('characters.wizard.reassign.hint')}</span>
        </span>
      </label>
      {reassigned !== null && (
        <div className="flex flex-wrap gap-3">
          {slots.map((ability, index) => {
            const amount = current[ability] ?? 0;
            return (
              <span key={index} className="flex items-center gap-2">
                <span className="font-semibold text-buff-foreground">+{amount}</span>
                <OptionSelect<Ability>
                  name={`reassign-${index}`}
                  ariaLabel={t('characters.wizard.reassign.target', { amount })}
                  value={ability}
                  options={abilityOptions}
                  onValueChange={(to) =>
                    onChange(withReassignedSpeciesIncreases(draft, moveIncrease(current, ability, to)))
                  }
                />
              </span>
            );
          })}
        </div>
      )}
    </section>
  );
}

/** Halbelf & Co.: so viele weitere Attribute wie erlaubt, keines mit fester Erhöhung */
function SpeciesIncreaseChoice({ draft, resolved, onChange }: IncreaseProps) {
  const t = useTranslations();
  const choice = speciesChoice(resolved);
  if (choice === null) {
    return null;
  }
  const chosen = draft.build.speciesIncreases;
  const toggle = (ability: Ability) =>
    onChange(
      withSpeciesIncreases(
        draft,
        chosen.includes(ability) ? chosen.filter((other) => other !== ability) : [...chosen, ability],
      ),
    );
  return (
    <fieldset className="space-y-3">
      <legend className="text-lg font-semibold">
        {t('characters.wizard.speciesChoice', { count: choice.count, amount: choice.amount })}
      </legend>
      <div className="flex flex-wrap gap-2">
        {ABILITIES.filter((ability) => fixedSpeciesIncrease(resolved, ability) === 0).map((ability) => (
          <ToggleChip
            key={ability}
            label={t(`attributes.${ability}`)}
            checked={chosen.includes(ability)}
            disabled={!chosen.includes(ability) && chosen.length >= choice.count}
            onToggle={() => toggle(ability)}
          />
        ))}
      </div>
    </fieldset>
  );
}

function speciesDetails(
  entry: Pick<Species, 'sizes' | 'speed' | 'abilityScoreIncrease'> | BuildSpecies,
  t: ReturnType<typeof useTranslations>,
): string {
  return [
    entry.sizes.length === 0 ? null : sizesText(entry.sizes, t),
    entry.speed === null ? null : speedText(entry.speed),
    entry.abilityScoreIncrease === null ? null : abilityIncreaseText(entry.abilityScoreIncrease, t),
  ]
    .filter((part) => part !== null)
    .join(' · ');
}
