import type { ClassDescription } from '@dnd/domain';
import { useTranslations } from 'next-intl';
import { ProgressionBadge } from '../../../compendium/components/ProgressionBadge';
import { abilitiesText, skillChoiceText } from '../../../compendium/presenters/characterOptionLabels';
import { ChoiceCard, ChoiceGrid } from '../ChoiceCard';
import { CustomClassForm, NEW_CUSTOM_CLASS } from '../custom/CustomClassForm';
import { withClass, withSubclass } from '../wizardDraft';
import type { StepProps } from './stepProps';

export function ClassStep({ draft, options, onChange }: StepProps) {
  const t = useTranslations();
  const chosen = draft.build.classes[0];
  const choice = chosen?.characterClass;
  const selectedEntry = options.catalog.classes.find(
    (entry) => choice?.source === 'compendium' && choice.id === entry.id,
  );
  return (
    <div className="space-y-8">
      <ChoiceGrid label={t('characters.wizard.steps.class')}>
        {options.catalog.classes.map((entry) => (
          <ChoiceCard
            key={entry.id}
            title={entry.name}
            selected={entry === selectedEntry}
            onSelect={() => onChange(withClass(draft, { source: 'compendium', id: entry.id, name: entry.name }))}
          >
            {t('characterClasses.primaryAbilities')}: {abilitiesText(entry.primaryAbilities, t)}
            {entry.spellcasting !== null && (
              <span className="block">
                <ProgressionBadge progression={entry.spellcasting.progression} />
              </span>
            )}
          </ChoiceCard>
        ))}
        <ChoiceCard
          custom
          title={t('characters.wizard.custom.class')}
          selected={choice?.source === 'custom'}
          onSelect={() => onChange(withClass(draft, { source: 'custom', entry: NEW_CUSTOM_CLASS }))}
        >
          {t('characters.wizard.custom.hint')}
        </ChoiceCard>
      </ChoiceGrid>
      {choice?.source === 'custom' && (
        <CustomClassForm
          entry={choice.entry}
          onChange={(entry) => onChange(withClass(draft, { source: 'custom', entry }))}
        />
      )}
      {selectedEntry !== undefined && (
        <>
          <SubclassChoice
            entry={selectedEntry}
            subclasses={options.subclasses[selectedEntry.id] ?? []}
            subclass={chosen?.subclass ?? null}
            onSubclass={(subclass) => onChange(withSubclass(draft, subclass))}
          />
          <ClassFacts entry={selectedEntry} />
        </>
      )}
    </div>
  );
}

/**
 * Beginnt die Unterklasse auf Stufe 1 (2014: Kleriker, Zauberer, Hexenmeister), wird sie hier gewählt – ein zweiter
 * Klick hebt die Wahl auf. Sonst sagt der Abschnitt, ab wann sie kommt und welche es gibt.
 */
function SubclassChoice(props: {
  readonly entry: ClassDescription;
  readonly subclasses: readonly string[];
  readonly subclass: string | null;
  readonly onSubclass: (subclass: string | null) => void;
}) {
  const t = useTranslations('characters.wizard');
  const { entry, subclasses } = props;
  const options = subclasses.length === 0 ? '' : t('subclassOptions', { options: subclasses.join(', ') });
  return (
    <section aria-labelledby="subclass-heading" className="space-y-3">
      <h2 id="subclass-heading" className="text-lg font-semibold">
        {t('subclass')}
      </h2>
      {entry.subclassLevel === 1 && subclasses.length > 0 ? (
        <ChoiceGrid label={t('subclass')}>
          {subclasses.map((name) => (
            <ChoiceCard
              key={name}
              title={name}
              selected={props.subclass === name}
              onSelect={() => props.onSubclass(props.subclass === name ? null : name)}
            />
          ))}
        </ChoiceGrid>
      ) : (
        <p className="text-sm text-muted-foreground">
          {t('subclassAtLevel', { name: entry.name, level: entry.subclassLevel })} {options}
        </p>
      )}
    </section>
  );
}

/** Was die gewählte Klasse mitbringt */
function ClassFacts({ entry }: { readonly entry: ClassDescription }) {
  const t = useTranslations();
  const facts = [
    [t('characterClasses.hitDie'), t('characterClasses.hitDieValue', { die: entry.hitDie })],
    [t('characterClasses.savingThrows'), abilitiesText(entry.savingThrows, t)],
    [t('characterClasses.skills'), skillChoiceText(entry.skillChoice, t)],
    [t('characterClasses.armor'), entry.armorTraining ?? t('characterOptions.none')],
    [t('characterClasses.weapons'), entry.weaponProficiencies],
  ] as const;
  return (
    <section aria-label={entry.name} className="rounded-xl border bg-card p-5">
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs tracking-wider text-muted-foreground uppercase">{label}</dt>
            <dd className="text-heading">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
